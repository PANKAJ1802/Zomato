import {postUserDetails,getUserDetails} from "../repositotry/user.repo.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export let postDetails= async (req,res)=>{
    let {name,email,password}=req.body;
    if(!name||!email||!password){
        res.status(400).send("All fields are required")
    }
    let hashPassword= await bcrypt.hash(password,10);
    let user=await postUserDetails(name,email,hashPassword);
    if(user.error){
        res.status(409).send(user.error)
    }
    else{
        res.send("User saved")
    }
}

export let getDetails= async (req,res)=>{
    try{
        let{email,password}=req.body;
        if(!email || !password){
            return res.status(409).send("All feilds are required")
        }
        let user= await getUserDetails(email,password);
        if(user.error){
        return res.status(409).send(user.error);
        }
        if(user){
            const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"2h"});
           return res
           .cookie("jwtToken",token,{maxAge:2*60*60*1000})
           .json({success:true,msg:"user login succesfully"})
        }
    }
    catch(err){
        console.log(err.message);
        return res.status(500).json({ error: "Internal server error" });
    }

}

export let userLoggedOut= (req,res)=>{
    res.clearcookie("token");
    res.status(201).json({message:"user logout sucessfully"})
}