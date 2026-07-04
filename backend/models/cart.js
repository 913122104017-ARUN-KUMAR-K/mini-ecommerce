import mongoose from "mongoose";
const cartschema=mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    },
    products:[
  {
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"product"
    },
     quantity:Number
  }
    ],
 totalprice:Number,
    
},{ timestamps: true })
export default mongoose.model("cart",cartschema);