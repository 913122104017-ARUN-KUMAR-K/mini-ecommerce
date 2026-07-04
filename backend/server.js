import express from "express";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();
import connectdb from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import productRoutes from "./routes/productRoutes.js"
import reviewRoutes from "./routes/reviewRoutes.js";

import favouriteRoutes from "./routes/favouriteRoutes.js"
const app=express();
app.use(cors());
app.use(express.json());

app.use("/api/favourite",favouriteRoutes);

app.use("/api", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reviews", reviewRoutes);


connectdb();

 app.listen(process.env.PORT,()=>{
    console.log(`server is connected to the ${process.env.PORT} port` );
 })
