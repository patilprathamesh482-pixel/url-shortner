
#!/bin/bash
# Run this inside a container that has mongo shell installed.
# This script initializes a minimal sharded cluster for local testing.
echo "Initiating config replica set..."
mongosh --eval 'rs.initiate({_id: "cfgReplSet", configsvr: true, members: [{_id:0, host:"mongo-cfg:27020"}]})'
echo "Initiating shard replica set..."
mongosh --port 27018 --eval 'rs.initiate({_id:"rs0", members:[{_id:0, host:"mongo1:27018"}]})'
echo "Adding shards..."
mongosh --port 27017 --eval 'sh.addShard("rs0/mongo1:27018")'
echo "Enabling sharding for db and collection..."
mongosh --port 27017 --eval 'sh.enableSharding("url-shortener"); sh.shardCollection("url-shortener.urls", { shortId: "hashed" })'
