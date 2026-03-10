
import { Worker } from "bullmq"
import { connectMongo } from "../../api/src/config/mongo"
import { ClickModel } from "../../api/src/models/click.model"

async function start() {
  await connectMongo()

  const worker = new Worker(
    "clicks",
    async (job) => {
      const data = job.data
      await ClickModel.create({
        shortId: data.shortId,
        timestamp: new Date(data.ts),
        userAgent: data.ua,
      })
    },
    {
      connection: {
        host: process.env.REDIS_HOST || "localhost",
        port: Number(process.env.REDIS_PORT || 6379),
      },
    }
  )

  worker.on("error", (err) => {
    console.error("Worker error:", err)
  })

  console.log("Analytics worker started")
}

start().catch((err) => {
  console.error("Failed to start analytics worker:", err)
  process.exit(1)
})
