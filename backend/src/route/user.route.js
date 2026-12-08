import { Router } from "express";
import { createUser, deleteUser, editUser, getAllUser, loginUser, logout } from "../controller/user.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";


const userRouter = Router()


userRouter.post("/register",createUser)
userRouter.get("/all-users", authMiddleware,getAllUser)
userRouter.post("/login",loginUser)
userRouter.put("/:userId",editUser)
userRouter.delete("/delete/:userId",deleteUser)
userRouter.post("/logout", authMiddleware, logout)

export default userRouter;