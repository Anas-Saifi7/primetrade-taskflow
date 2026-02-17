import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register=async(req,res)=>{
 try{

 const {name,email,password}=req.body;

 const exist=await User.findOne({email});
 if(exist) return res.status(400).json("Email exists");

 const hash=await bcrypt.hash(password,10);

 await User.create({name,email,password:hash});

 res.json("Registered");

 }catch(e){
  res.status(500).json(e.message);
 }
};


export const login=async(req,res)=>{
 try{

 const {email,password}=req.body;

 const user=await User.findOne({email});
 if(!user) return res.status(400).json("No user");

 const ok=await bcrypt.compare(password,user.password);
 if(!ok) return res.status(400).json("Wrong password");

 const token=jwt.sign(
   {id:user._id},
   process.env.JWT_SECRET,
   {expiresIn:"7d"}
 );

 res.json({token});

 }catch(e){
  res.status(500).json(e.message);
 }
};


export const profile=async(req,res)=>{
 const user=await User.findById(req.user.id).select("-password");
 res.json(user);
};
