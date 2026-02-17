import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";

dotenv.config();

const app=express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/",authRoutes);
app.use("/",taskRoutes);

app.listen(process.env.PORT,()=>{
 console.log("Server running");
});
