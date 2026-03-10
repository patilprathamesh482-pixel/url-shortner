
import { redis } from "../redis-client"

export async function isAllowed(key:string, windowMs:number, maxRequests:number){
  const now = Date.now()
  const windowStart = now - windowMs
  await (redis as any).zremrangebyscore(key, 0, windowStart)
  const count = await (redis as any).zcard(key)
  if (count >= maxRequests) return false
  await (redis as any).zadd(key, now, `${now}-${Math.random()}`)
  await (redis as any).expire(key, Math.ceil(windowMs/1000))
  return true
}
