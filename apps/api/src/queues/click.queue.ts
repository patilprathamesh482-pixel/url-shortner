
import { Queue } from "bullmq"

export const clickQueue = new Queue("clicks", {
  connection: { host: process.env.REDIS_HOST || "localhost", port: Number(process.env.REDIS_PORT || 6379) }
})
