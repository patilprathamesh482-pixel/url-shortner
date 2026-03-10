
import { Router } from "express"
import { createShort, redirect } from "../controllers/url.controller"

const router = Router()
router.post("/shorten", createShort)
router.get("/:id", redirect)
export default router
