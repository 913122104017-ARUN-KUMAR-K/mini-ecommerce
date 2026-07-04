import express from "express"
import { toggleFavourite,getFavourite  } from "../controller/favouritecontroller.js"
import {protect} from "../middleware/authmiddleware.js"
const router = express.Router()
router.post("/",protect,toggleFavourite);
router.get("/",protect,getFavourite);
export default router