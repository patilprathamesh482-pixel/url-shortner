
import express from "express"
import urlRoutes from "./routes/url.routes"
import metricsRoutes from "./routes/metrics.routes"
import { metricsMiddleware } from "./middleware/metrics"

const app = express()
app.use(express.json())
app.use(metricsMiddleware)
app.use("/", urlRoutes)
app.use(metricsRoutes)
export default app
