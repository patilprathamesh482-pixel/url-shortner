
import { UrlModel } from "../models/url.model"

export async function createUrl(doc:any){
  return UrlModel.create(doc)
}

export async function findUrl(id:string){
  return UrlModel.findOne({ $or: [{ shortId: id }, { alias: id }] })
}

export async function incrementClicks(id:string){
  return UrlModel.updateOne(
    { $or: [{ shortId: id }, { alias: id }] },
    { $inc: { clicks: 1 } }
  )
}
