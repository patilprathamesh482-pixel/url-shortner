
import QRCode from "qrcode"
import { redis } from "../shared/redis-client"

export async function getQrForId(id:string, size=300){
  const cacheKey = `qr:${id}:${size}`
  const cached = await redis.get(cacheKey)
  if(cached) return Buffer.from(cached, "base64")
  const baseUrl = process.env.PUBLIC_BASE_URL || "http://localhost:5001"
  const url = `${baseUrl}/${id}`
  const buf = await QRCode.toBuffer(url, { width: size })
  await redis.set(cacheKey, buf.toString("base64"), "EX", 86400)
  return buf
}
