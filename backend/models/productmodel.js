import mongoose from "mongoose";
const productschema=mongoose.Schema({
    Name:{
        type: String,
      required: true
    },
    Price:{
        type:Number,
      required: true
    },
    Description: {
      type: String,
      required: true
    },
  Category:{
      type: String,
      required: true,
      enum:[
          'Electronics',
          'Mobile Phone',
          'Laptop',
          'Accessories',
          'Headphone',
          'Food',
          'Book',
          'Sport',
         'Outdoor',
         'Home'
      ]
    },
    Stock:{
        type:Number,
        required:true
    },
    Image:{
        type:String,
        required:true
    },
    review:[{
      type:mongoose.Schema.Types.ObjectId,
      ref:"review",
    }],
    averagerating :{
    type:Number,
    default:0
    },
    numofreview:{
    type:Number,
  default:0
    },
Createdby:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"user",
    required:true
}
},{timestamps:true})
export default mongoose.model("product",productschema)