import { Router } from "express";
import { createUser, deleteUser, editUser, getAllUser, getUserById, loginUser, logout } from "../controller/user.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";


const userRouter = Router()


userRouter.post("/register",createUser)
userRouter.get("/all-users", authMiddleware,getAllUser)
userRouter.post("/login",loginUser)
userRouter.post("/logout", authMiddleware, logout)
userRouter.put("/edit/:userId",editUser)
userRouter.delete("/delete/:userId",deleteUser)
userRouter.get("/user-details/:userId", authMiddleware, getUserById)

export default userRouter;