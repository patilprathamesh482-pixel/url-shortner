
import client from "prom-client"
export const register = new client.Registry()
client.collectDefaultMetrics({ register })
export const httpRequests = new client.Histogram({
  name: "http_request_duration_ms",
  help: "http request duration ms",
  labelNames: ["method", "route", "status"],
  buckets: [5,10,50,100,200,500]
})
export const cacheHit = new client.Counter({ name: "cache_hits_total", help: "redis cache hits" })
export const cacheMiss = new client.Counter({ name: "cache_miss_total", help: "redis cache misses" })
export const queueProcessed = new client.Counter({ name: "queue_jobs_processed", help: "jobs processed" })
register.registerMetric(httpRequests)
register.registerMetric(cacheHit)
register.registerMetric(cacheMiss)
register.registerMetric(queueProcessed)
