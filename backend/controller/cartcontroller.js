import cart from "../models/cart.js"
import productmodel from "../models/productmodel.js"
export const addtocart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const userId = req.user.id;

    console.log("req.body:", req.body);
    console.log("req.user:", req.user);

    if (!productId || !quantity) {
      return res.status(400).json({
        success: false,
        message: "productId and quantity are required",
      });
    }

    const product = await productmodel.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    let c = await cart.findOne({ user: userId });

    if (!c) {
      c = new cart({
        user: userId,
        products: [],
        totalprice: 0,
      });
    }

    const itemidx = c.products.findIndex(
      (p) => p.product.toString() === productId
    );

    if (itemidx >= 0) {
      c.products[itemidx].quantity += Number(quantity);
    } else {
      c.products.push({
        product: productId,
        quantity: Number(quantity),
      });
    }

    let total = 0;
    for (const item of c.products) {
      const p = await productmodel.findById(item.product);
      if (p) {
        total += p.Price * item.quantity;
      }
    }

    c.totalprice = total;

    await c.save();

    res.status(200).json({
      success: true,
      cart: c,
    });
  } catch (error) {
    console.log("ADD TO CART ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Add to cart failed",
      error: error.message,
    });
  }
};

export const getcart=async(req,res)=>{
    try {
      const userId = req.user.id
      const c=await cart.findOne({user:userId}).populate("products.product");
      if(!c)
        return res.status(404).json("emty cart");
     res.status(200).json(c);
    } catch (error) {
         res.status(500).json("failed to get cart")
    }
}

export const updatecart=async(req,res)=>{
 try {
    const {productId,quantity}=req.body;
    
    const c=await cart.findOne({user:req.user.id})
    if(!c)
        return res.status(404).json("cart not found");
    const item=c.products.find((p)=>p.product.toString()===productId.toString())
    console.log(item)
    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Product not found in cart"
      });
    }
    if(quantity<=0) {
      c.products=c.products.filter((p)=>p.product.toString()!==productId.toString());
    } else {
      item.quantity = quantity;
    }
    let total = 0
for(const item of c.products){
  const p = await productmodel.findById(item.product)
  total += p.Price * item.quantity
}
c.totalprice = total
    
    await c.save();
    res.status(200).json(c);
 } catch (error) {
    console.log(error);
    res.status(500).json("update failed")
 }
}
export const removecartitem = async (req, res) => {
  try {
    const { productId } = req.params;
    const c = await cart.findOne({ user: req.user.id }).populate("products.product");
    if (!c) {
      return res.status(404).json({ message: "Cart not found" });
    }
    const item = c.products.find(
      (p)=>p.product._id.toString() === productId
    );
    if (!item) {
      return res.status(404).json({ message: "Product not in cart" });
    }
    const removedPrice = item.product.Price * item.quantity;
    c.totalprice -= removedPrice;
    c.products = c.products.filter(
      (p) => p.product._id.toString() !== productId);
    await c.save();
    res.status(200).json({ success: true, cart: c });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "remove failed" });
  }
};
export const clearcart = async(req,res)=>{
 try{
  await cart.findOneAndDelete({user:req.user.id})
  res.status(200).json({success:true,message:"cart cleared"
  })
 }
 catch(error){
  res.status(500).json("clear cart failed")
 }
}