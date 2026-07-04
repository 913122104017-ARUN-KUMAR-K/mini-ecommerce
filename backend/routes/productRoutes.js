import express from "express"

import {
 getallproducts,
 getsingleproduct,
 createproduct,
 updateproduct,
 deleteproduct,
 searchProducts,
 getCategoryProducts
} from "../controller/productcontroller.js"

import { protect, adminOnly } from "../middleware/authmiddleware.js"
import upload from "../middleware/upload.js";
const router = express.Router()

router.get("/", getallproducts)
router.get("/search",searchProducts)
router.get("/category",getCategoryProducts)
router.get("/:id", getsingleproduct)

router.post("/",protect, adminOnly,upload.single("Image"),createproduct)
router.put("/:id", protect, adminOnly,upload.single("Image"), updateproduct)
router.delete("/:id", protect, adminOnly, deleteproduct)

export default router