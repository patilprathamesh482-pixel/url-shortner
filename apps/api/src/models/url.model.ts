
import mongoose from "mongoose"

const schema = new mongoose.Schema({
  shortId:{type:String, index:true},
  alias:{type:String, trim:true},
  originalUrl:String,
  createdAt:{type:Date,default:Date.now},
  expiresAt:Date,
  clicks:{type:Number,default:0}
})

schema.index({ shortId: "hashed" }) // shard-friendly
schema.index(
  { alias: 1 },
  { unique: true, partialFilterExpression: { alias: { $type: "string" } } }
)
export const UrlModel = mongoose.model("Url", schema)
