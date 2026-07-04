import jwt from "jsonwebtoken"
import User from "../models/usermodel.js"


export const protect = async (req,res,next)=>{
 try{
  const authHeader = req.headers.authorization
  if(!authHeader.startsWith("Bearer")){
   return res.status(401).json({message:"No token"})
  }
  const token = authHeader.split(" ")[1];

  const decoded = jwt.verify(token,process.env.JWT_USER_SECRET);
  
  req.user = await User.findById(decoded.id).select("-password")
  next()
 }catch(error){
  res.status(401).json({message:"Token invalid"})
 }
}
export const adminOnly = (req,res,next)=>{
 if(req.user.role !== "admin"){
  return res.status(403).json({
   message:"Admin access only"
  })
 }
 next()

}