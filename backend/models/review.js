import mongoose from "mongoose"
 const reviewschema=mongoose.Schema({
    product:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"product"
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user"
    },
    rating:Number,
    comment:String,
 },{timestamps:true})
 export default mongoose.model("review",reviewschema);