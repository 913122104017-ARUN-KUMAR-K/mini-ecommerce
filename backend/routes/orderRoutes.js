import express from "express"

import {
 createOrder,
 getUserOrders,
 getAllOrders,
 updateOrderStatus,
 deleteOrder,
 updatePaymentStatus
} from "../controller/ordercontroller.js"

import { protect, adminOnly } from "../middleware/authmiddleware.js"

const router = express.Router()

// User
router.post("/", protect, createOrder)
router.get("/myorders", protect, getUserOrders)

// Admin
router.get("/", protect, adminOnly, getAllOrders)
router.put("/:id", protect, adminOnly, updateOrderStatus)
router.delete("/:id", protect, adminOnly, deleteOrder)
// routes/orderroute.js
router.put("/pay/:id", protect, updatePaymentStatus);
export default router