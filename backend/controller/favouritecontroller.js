import favouritemodel from "../models/favouritemodel.js";
export const toggleFavourite = async (req,res) => {

  try {

    const { productId } = req.body;
    const userId = req.user._id;

    let favourite = await favouritemodel.findOne({ user: userId });

    if(!favourite){
      favourite = await favouritemodel.create({
        user:userId,
        products:[{product:productId}]
      });

      return res.json({message:"Added to favourites"});
    }

    // check if product already exists
    const index = favourite.products.findIndex(
      (p)=> p.product.toString() === productId
    );

    if(index > -1){

      favourite.products.splice(index,1);
      await favourite.save();

      return res.json({message:"Removed from favourites"});
    }

    favourite.products.push({product:productId});
    await favourite.save();

    res.json({message:"Added to favourites"});

  } 
  catch(error){

    console.log(error);   // IMPORTANT for debugging
    res.status(500).json({ message:"Server Error" });

  }

};
export const getFavourite = async(req,res)=>{

 try{

 const favourite = await favouritemodel
 .findOne({user:req.user._id})
 .populate("products.product");

 if(!favourite){
 return res.json({products:[]});
 }

 const products = favourite.products.map(p => p.product);

 res.json({products});

 }catch(error){

 res.status(500).json({message:error.message});

 }

};