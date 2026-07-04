import mongoose from "mongoose";

const orderschema = mongoose.Schema({
  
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

  totalprice:{
    type:Number
  },

  address:{
    type:String,
    required:true
  },

  phoneno:{
    type:Number,
    required:true
  },

  status:{
    type:String,
    default:"pending",
    enum:["pending","shipping","delivery"]
  },
paymentStatus:{
  type:String,
  default:"pending",
  enum:["pending","paid","failed"]
 }
},{timestamps:true});

export default mongoose.model("order",orderschema);