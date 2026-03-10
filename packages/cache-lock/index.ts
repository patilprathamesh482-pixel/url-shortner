
import { redis } from "../redis-client"

// Simple distributed lock using SET NX EX
export async function acquireLock(key:string, ttlSec = 5): Promise<boolean> {
  const res = await (redis as any).set(key, "1", "NX", "EX", ttlSec)
  return res === "OK"
}

export async function releaseLock(key:string): Promise<void> {
  await redis.del(key)
}
