
import { Request, Response } from "express"
import { shorten, getUrl, incrementUrlClicks } from "../services/url.service"
import { redis } from "../shared/redis-client"
import { acquireLock, releaseLock } from "../shared/cache-lock"
import { clickQueue } from "../queues/click.queue"
import { httpRequests, cacheHit, cacheMiss } from "../observability/metrics"

export async function createShort(req:Request, res:Response){
  try{
    const { url, alias } = req.body
    const doc = await shorten(url, alias)
    const baseUrl = process.env.PUBLIC_BASE_URL || `${req.protocol}://${req.get("host")}`
    res.json({ shortUrl: `${baseUrl}/${doc.shortId}` })
  } catch (err:any){
    if(err?.code === 11000){
      return res.status(409).json({ error: "Alias already exists" })
    }
    throw err
  }
}

export async function redirect(req:Request, res:Response){
  const { id } = req.params
  const cacheKey = `url:${id}`

  const cached = await redis.get(cacheKey)
  if(cached){
    cacheHit.inc()
    // increment clicks counter for hot detection
    await redis.incr(`clicks:${id}`)
    await redis.expire(`clicks:${id}`, 60)
    await incrementUrlClicks(id)
    // enqueue analytics job
    await clickQueue.add("click", { shortId: id, ts: Date.now(), ua: req.headers['user-agent'] || '' })
    return res.redirect(cached)
  }

  cacheMiss.inc()
  const lockKey = `lock:url:${id}`
  const got = await acquireLock(lockKey, 5)
  if(got){
    try{
      const urlDoc = await getUrl(id)
      if(!urlDoc) return res.status(404).send("Not found")
      await redis.set(cacheKey, urlDoc.originalUrl, "EX", 86400)
      await redis.incr(`clicks:${id}`)
      await redis.expire(`clicks:${id}`, 60)
      await incrementUrlClicks(id)
      await clickQueue.add("click", { shortId: id, ts: Date.now(), ua: req.headers['user-agent'] || '' })
      // set promotion header to allow CDN caching for hot URLs
      res.setHeader("Cache-Control", "public, max-age=3600")
      return res.redirect(urlDoc.originalUrl)
    } finally {
      await releaseLock(lockKey)
    }
  } else {
    // wait briefly for the refiller
    await new Promise(r => setTimeout(r, 50))
    const c2 = await redis.get(cacheKey)
    if(c2){
      await incrementUrlClicks(id)
      await clickQueue.add("click", { shortId: id, ts: Date.now(), ua: req.headers['user-agent'] || '' })
      return res.redirect(c2)
    }
    return res.status(503).send("try again")
  }
}
