import mongoose from "mongoose";

const taskSchema=new mongoose.Schema({
 userId:String,
 title:String,
 description:String,
 status:String
},{timestamps:true});

export default mongoose.model("Task",taskSchema);
