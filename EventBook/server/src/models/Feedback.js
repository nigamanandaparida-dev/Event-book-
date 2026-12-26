import mongoose from "mongoose";
const schema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},rating:{type:Number,min:1,max:5,required:true},message:{type:String,required:true,trim:true,maxlength:1000}},{timestamps:true});
export default mongoose.model("Feedback",schema);
