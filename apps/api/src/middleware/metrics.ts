
import { httpRequests } from "../observability/metrics"

export function metricsMiddleware(req:any,res:any,next:any){
  const start = Date.now()
  res.on("finish", () => {
    const duration = Date.now() - start
    httpRequests.labels(req.method, req.route?.path || req.path, String(res.statusCode)).observe(duration)
  })
  next()
}
