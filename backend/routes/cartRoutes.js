import express from "express"
import {
 addtocart,
 getcart,
 updatecart,
 removecartitem,
 clearcart
} from "../controller/cartcontroller.js"

import { protect } from "../middleware/authmiddleware.js"

const router = express.Router()

router.post("/add", protect, addtocart)
router.get("/", protect, getcart)
router.put("/update", protect, updatecart)
router.delete("/remove/:productId", protect, removecartitem)
router.delete("/clear", protect, clearcart)

export default router