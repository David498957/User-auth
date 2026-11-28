import { Router } from "express";
import { createUser, deleteUser, editUser, getAllUser, loginUser } from "../controller/user.controller.js";
const userRouter = Router()


userRouter.post("/register",createUser)
userRouter.get("/all-users",getAllUser)
userRouter.post("/login",loginUser)
userRouter.put("/:userId",editUser)
userRouter.delete("/delete/:userId",deleteUser)
export default userRouter;