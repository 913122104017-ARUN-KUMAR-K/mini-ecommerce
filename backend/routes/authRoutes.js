import express from "express"
import { register, login,updateProfile,getProfile} from "../controller/authcontrolleruser.js"
import { protect } from "../middleware/authmiddleware.js"
const router = express.Router()
router.post("/register", register)
router.post("/login", login)
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);

export default router