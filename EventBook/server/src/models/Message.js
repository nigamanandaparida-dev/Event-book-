import mongoose from "mongoose";
const schema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},subject:{type:String,required:true,trim:true,maxlength:100},body:{type:String,required:true,trim:true,maxlength:1500}},{timestamps:true});
export default mongoose.model("Message",schema);
