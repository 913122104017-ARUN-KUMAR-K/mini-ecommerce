import User from "../models/usermodel.js"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
export const register = async (req,res)=>{
 try{
  const {name,email,password,role} = req.body
console.log(req.body);
  const userExist = await User.findOne({email})
  if(userExist){
   return res.status(400).json({message:"User already exists"})
  }
  const hashedPassword = await bcrypt.hash(password,10)
  const user = await User.create({name,email,password:hashedPassword,role
  })
  res.status(201).json({
   success:true,
   user
  })
 }catch(error){
  console.log(error)
  res.status(500).json({message:error.message})
 }
}
export const login = async (req,res)=>{
 try{
  const {email,password,role} = req.body
 

console.log(req.body);
  const user = await User.findOne({email})
  
  if(!user){
   return res.status(404).json({message:"User not found"})
  }
  
  const isMatch = await bcrypt.compare(password,user.password)
  if(!isMatch){
   return res.status(400).json({message:"Invalid password"})
  } 
   if(role && user.role !== role){
   return res.status(403).json({
    message:"Access denied"
   })
  }
  const token = jwt.sign(
   {id:user._id},
   process.env.JWT_USER_SECRET,
   {expiresIn:"7d"}
  )
  res.status(200).json({success:true,token,user})
 }catch(error){
  res.status(500).json({message:"something wrond"})
 }
}
// GET PROFILE
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE PROFILE
export const updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.name = name || user.name;
    user.email = email || user.email;

    await user.save();

    res.json({ message: "Profile updated" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};