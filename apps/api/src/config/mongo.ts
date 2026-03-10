
import mongoose from "mongoose"

export async function connectMongo(){
  // Connect through mongos for local sharded setup. Override with MONGO_URI when needed.
  const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/url-shortener"
  await mongoose.connect(mongoUri)
  console.log("Mongo connected")
}
