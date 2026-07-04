import express from "express"

import {
 createReview,
 getProductReviews,
 updateReview,
 deleteReview
} from "../controller/reviewcontroller.js"

import { protect } from "../middleware/authmiddleware.js"

const router = express.Router()

router.post("/", protect, createReview)
router.get("/:id", getProductReviews)
router.put("/:id", protect, updateReview)
router.delete("/:id", protect, deleteReview)

export default router