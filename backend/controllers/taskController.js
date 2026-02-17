import Task from "../models/Task.js";

export const getTasks=async(req,res)=>{
 const tasks=await Task.find({userId:req.user.id});
 res.json(tasks);
};

export const createTask=async(req,res)=>{
 const t=await Task.create({
  ...req.body,
  userId:req.user.id
 });
 res.json(t);
};

export const updateTask=async(req,res)=>{
 const t=await Task.findByIdAndUpdate(
   req.params.id,
   req.body,
   {new:true}
 );
 res.json(t);
};

export const deleteTask=async(req,res)=>{
 await Task.findByIdAndDelete(req.params.id);
 res.json("Deleted");
};
