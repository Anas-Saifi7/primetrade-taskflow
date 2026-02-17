import express from "express";
import auth from "../middleware/authMiddleware.js";
import {
 getTasks,
 createTask,
 updateTask,
 deleteTask
} from "../controllers/taskController.js";

const r=express.Router();

r.get("/tasks",auth,getTasks);
r.post("/tasks",auth,createTask);
r.put("/tasks/:id",auth,updateTask);
r.delete("/tasks/:id",auth,deleteTask);

export default r;
