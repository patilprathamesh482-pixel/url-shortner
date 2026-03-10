
import { createUrl, findUrl, incrementClicks } from "../repositories/url.repository"
import { encode } from "../shared/base62"
import { generateId } from "../shared/id-generator"
import { redis } from "../shared/redis-client"

export async function shorten(originalUrl:string, alias?:string){
  let shortId = alias
  if(!shortId){
    const id = generateId()
    shortId = encode(id)
  }
  const normalizedAlias = alias?.trim()
  const doc = await createUrl({
    shortId,
    originalUrl,
    ...(normalizedAlias ? { alias: normalizedAlias } : {}),
  })
  // warm cache
  await redis.set(`url:${shortId}`, originalUrl, "EX", 86400)
  return doc
}

export async function getUrl(id:string){
  return findUrl(id)
}

export async function incrementUrlClicks(id:string){
  return incrementClicks(id)
}
