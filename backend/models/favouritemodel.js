import mongoose, { Types } from "mongoose"
const favouriteschema=mongoose.Schema({
     user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
      },
      products:[
        {
          product:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"product"
          }
        }
      ]
},{timestamps:true})
 export default mongoose.model("favourite",favouriteschema);