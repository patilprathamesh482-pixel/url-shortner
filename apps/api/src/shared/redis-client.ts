import Redis from "ioredis"

const redisHost = process.env.REDIS_HOST || "localhost"
const redisPort = Number(process.env.REDIS_PORT || 6379)

export const redis = new Redis({
  host: redisHost,
  port: redisPort,
  lazyConnect: true,
  maxRetriesPerRequest: 1,
  retryStrategy(times) {
    if (times > 3) return null
    return Math.min(times * 200, 1000)
  },
})

redis.on("error", (err) => {
  const message = err instanceof Error ? err.message : String(err)
  console.error(`Redis connection error (${redisHost}:${redisPort}): ${message}`)
})
