import express from "express"

import dotenv from "dotenv"
import cors from "cors"
import userRouter from "./route/user.route.js"
import { connectDB } from "./config/db.js"
const app = express()
const port = 5000
dotenv.config()
const corsOptions = {
  origin: ["http://localhost:5173/","https://user-auth-client.vercel.app/"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", ],
};
connectDB()
app.use(cors(corsOptions));
app.use(express.json())
app.get("/",(req,res) =>{res.send("Api working")})
app.use("/api/user",userRouter)
app.listen(port,()=>{
    console.log(`Server running on port ${port}`)
})