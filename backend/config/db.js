import mongoose from "mongoose";

const connectdb=()=>{mongoose.connect(process.env.MONGO_URL)
                .then(()=>console.log("Mongodb connected"))
                .catch((err)=>{console.log(err)});}
export default connectdb;