
import app from "./app"
import { connectMongo } from "./config/mongo"

async function start(){
  await connectMongo()
  app.listen(5002, () => console.log("API running on 5001"))
}

start()
