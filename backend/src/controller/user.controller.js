import User from "../model/user.auth.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import mongoose from "mongoose"
dotenv.config()

// controller for creating user
export const createUser = async(req,res) =>{
try {
    const {username, password, email} = req.body
    if (!username || !password || !email ) {
        return res.status(400).json({message:"username, password and email are required"}) 
    }
    const existingUser = await User.findOne({email})
    if (existingUser) {
        return res.status(400).json({message:"Email already exists"})
    }
    const hashedPassword = await bcrypt.hash(password,10)
    const newUser = new User({
        username, password:hashedPassword, email
    })
    await newUser.save()
    const userDetailsWithoutPassword = {
    id:newUser._id, email:newUser.email, username:newUser.username
}
    return res.status(200).json({message:"user created",userDetailsWithoutPassword})
} catch (error) {                    

   console.error(`error creating user ,${error}`) 
   return res.status(500).json({message:"internal server error" })
}

} 
// controller for getting all user
export const getAllUser = async(req,res) =>{
try {
    const users = await User.find({})
    if (users.length === 0) {
        return res.status(404).json({message:"User not found"})
    }
    return res.status(200).json(users.map(user => {
        return {
            _id: user._id,
            username: user.username,
            email: user.email
        }
    }))
} catch (error) {
    return res.status(500).json({message:"Internal server error"})
}
}

// controller for login uesr
export const loginUser = async(req,res) =>{
try {
   const {email, password} =  req.body 
   const existingUser = await User.findOne({email})
  if (!existingUser) {
    return res.status(404).json({message:"User with this email not found"})
  }
   const isMatch = await bcrypt.compare(password,existingUser.password)
   if (!isMatch) {
    return res.status(401).json({message:"Invalid credentials"})
   }
const token = jwt.sign({id: existingUser._id,email: existingUser.email},process.env.JWT_SECRET,{expiresIn:"1h"})
const userDetailsWithoutPassword = {
    id:existingUser._id, email:existingUser.email, username:existingUser.username
}
return res.status(200).json({message:"Login sucessful",userDetailsWithoutPassword,token})
} catch (error) {
     return res.status(500).json({message:"Internal server error"})
}

}

// controller for editing user details using put request
export const editUser = async(req, res) =>{
try {
    const userId = req.params.userId
if (!mongoose.isObjectIdOrHexString(userId)) {
return res.status(400).json({message:"Invalid user id"})
}
const userData = req.body
const updatedUser = await User.findByIdAndUpdate(userId, {$set:userData}, {returnDocument:"after"})
if (!updatedUser) {
return res.status(404).json({message:"User with this id not found"})
} 
return res.status(200).json({message:"user updated",updatedUser})
} catch (error) {
    return res.status(500).json({message:`internal server error:${error}`})
} 
}


export const getUserById = async(req,res) =>{
    const userId = req.params.userId
    try {
        if (!mongoose.isObjectIdOrHexString(userId)) {
            return res.status(400).json({message:"Invalid user id"})
        }
        const user = await User.findById(userId)
        if (!user) {
            return res.status(404).json({message:"User not found"})
        }
        const userDetails = {
            id:user._id,
            username:user.username,
            email:user.email
        }
        return res.status(200).json({message:"User found", user: userDetails})
    } catch (error) {
        return res.status(500).json({message:"Internal server error"})
    }
}

// controller for deleting user 
export const deleteUser = async(req,res) =>{
const userId = req.params.userId
try {
if (!mongoose.isObjectIdOrHexString(userId)) {
return res.status(400).json({message:"Invalid user id"})
}
const deletedUser = await User.findByIdAndDelete(userId)
if (!deletedUser) {
return res.status(404).json({message:"user not found"})
}
return res.status(200).json({message:"user deleted"})
} catch (error) {
    console.log(error)
   return res.status(500).json({message:"internal server error"})
}
}
export const logout = async(req,res) =>{
    return res.status(200).json({message:"Logout successful"})
}

// www.medlook.com.ng/userId/2468910 route params
// const userId = req.params.userId
// www.medlook.com.ng?userId=2468910 query
// const userId = req.query

