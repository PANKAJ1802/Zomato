import mongoose from "mongoose";
import userModel from "../models/user.model.js";
import bcrypt from "bcrypt";

export let postUserDetails=  async(name,email,password)=>{
    try{
        let emailALreadyExisted= await userModel.findOne({email});
        if(emailALreadyExisted){
            console.log("email already exists in database");
            return {error:"User already existed"}
        }
        else{
            let newUser= new userModel({
                name:name,
                email:email,
                password:password
            })
            await newUser.save();
            console.log("User sucessfully saved");
            return newUser;
            
        }
    }
    catch(err){
        console.log("Error during registartion:", err.message);
        return {error:"Failed to save info"}
    }
}

export let getUserDetails=async (email,password)=>{
    try{
         let user= await userModel.findOne({email});
        if(!user){
            return{error:"Invalid email"}
        }
        let match= await bcrypt.compare(password,user.password);
        if(!match){
            console.log("Password is not valid");
            return{error:"Invaid Password"}
        }
        else{
            return user;
        }
    }
    catch(err){
        console.log(err.message); 
    }
   
}