
import mongoose from "mongoose"

const schema = new mongoose.Schema({
  shortId: String,
  timestamp: Date,
  userAgent: String,
  ip: String
})

export const ClickModel = mongoose.model("Click", schema)
