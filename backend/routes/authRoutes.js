import express from "express";
import {register,login,profile} from "../controllers/authController.js";
import auth from "../middleware/authMiddleware.js";

const r=express.Router();

r.post("/register",register);
r.post("/login",login);
r.get("/profile",auth,profile);

export default r;
