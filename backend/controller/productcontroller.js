import productmodel from "../models/productmodel.js"
import mongoose from "mongoose";

export const getallproducts=async(req,res)=>{
  
    try {  
        const products=await productmodel.find({}  );
         if(!products)
        return res.status(404).json("data not found when get all prod");
    res.status(200).json({sucess:true,products});
    } catch (error) {
       res.status(404).json("failed to fetch the all data");
    }
   
}
export const getCategoryProducts = async (req,res)=>{
  try {
    const cat = req.query.cat;
    console.log("Category received:", req.query.cat);
 const products = await productmodel.find({ Category: cat });
 console.log(products)
 res.status(200).json({products});
  } catch (error) {
    res.status(500).json({message:error});
    
  }
 

}
export const getsingleproduct=async(req,res)=>{
    const id=req.params.id;
    try {  
        const product=await productmodel.findById(id);
         if(!product)
        return res.status(404).json("data not found when getsingle prod");
    res.status(200).json({success:true,product});
    } catch (error) {
        res.status(500).json("failed to fetch the single data");
    }

}
export const createproduct = async (req, res) => {
 
  try {

   const imageUrl = req.file?.path;
    const create = await productmodel.create({
      ...req.body,
      Image:imageUrl,
      review: [],
      Createdby: req.user._id
    });

    res.status(201).json({
      success: true,
      create
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Failed to create product",
      error: error.message
    });
  }
};
export const updateproduct = async (req,res)=>{

 try{

 const id = req.params.id

 const product = await productmodel.findById(id)

 if(!product){
  return res.status(404).json({message:"Product not found"})
 }

 product.Name = req.body.Name || product.Name
 product.Price = req.body.Price || product.Price
 product.Description = req.body.Description || product.Description
 product.Category = req.body.Category || product.Category
 product.Stock = req.body.Stock || product.Stock

 if(req.file){
  product.Image = req.file.path
 }

 await product.save()

 res.status(200).json(product)

 }catch(error){
  res.status(500).json({message:"Update failed"})
 }

}
export const searchProducts = async (req,res)=>{
 try{

 const keyword = req.query.keyword||" "
 const products = await productmodel.find({
  Name:{
   $regex: keyword,
   $options:"i"
  }
 })
 res.status(200).json({
  success:true,
  products
 })
 }catch(error){
  res.status(500).json({
   message:"Search failed"
  })
 }
}
export const deleteproduct=async(req,res)=>{
    const id=req.params.id;
    try {
    
        const product=await productmodel.findById(id);
         if(!product)
        return res.status(404).json("data not found when update prod");
     await  await productmodel.findByIdAndDelete(id);
    res.status(201).json({sucess:true,message:"delete the product"});
    } catch (error) {
        res.status(404).json("unable to delete");
    }

}