# Elite Production-Grade URL Shortener

This scaffold contains a full-featured production-style URL shortener with:
- Redis caching and (simulated) Redis cluster
- Cache stampede protection (distributed lock)
- Snowflake-style distributed ID generator + Base62 encoding
- MongoDB sharding scripts (local dev scaffolding)
- Sliding-window rate limiter
- BullMQ analytics pipeline (Redis backed)
- QR code generation and caching
- Hot URL detection and CDN promotion headers
- Prometheus metrics + Grafana dashboard skeleton
- Docker Compose for local multi-container stack (Redis cluster + Mongo replicaset)
- Kubernetes manifests skeleton
- Terraform skeleton for cloud infra
- k6 load test scripts and CI pipeline example

> This is a scaffold with implementation stubs and production-ready patterns.
