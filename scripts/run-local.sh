
#!/bin/bash
# Starts local docker compose stack and gives hints
docker-compose -f infrastructure/docker/docker-compose.yml up -d
echo "Waiting for services... (you may need to run mongo init script to enable sharding)"
echo "Then: cd apps/api && npm install && npm run dev"
