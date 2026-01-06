import mongoose from "mongoose";
import {foodpartnerModel} from "../model/foodPartner.model.js";
import {foodModel} from "../model/food.model.js";
import bcrypt from "bcrypt";

export let postFoodPartnertDetails=async(name,email,password,Business_Name,Address)=>{
    try{
        let user=await foodpartnerModel.findOne({email});
        if(user){
            console.log("already email registered");
            return {message:"Email already registered"}
        }
        else{
            let newFoodPartner= new foodpartnerModel({
                name:name,
                email:email,
                password:password,
                Business_Name:Business_Name,
                Address:Address
            });
            await newFoodPartner.save();
            return newFoodPartner;
        }
    }
    catch(err){
        console.log(err.message);
        
    }
}

export let partnerLoginDetails= async(email,password)=>{
    try{
        let user= await foodpartnerModel.findOne({email});
        if(!user){
            console.log("Invalid Email");
            return{error:"User Email ID is not valid"}
        }
        let checkPasword=await bcrypt.compare(password,user.password);
        if(!checkPasword){
            console.log("password not macth");
            return{err:"Wrong Password"}
        }
        else{
            return user;
        }
        
    }
    catch(err){
        console.log(err.message);
        
    }
}

export let foodPartnerDetails= async(id)=>{
    try{
        let foodPartnerDetails= await foodpartnerModel.findById(id);
        let videoByFoodPartner= await foodModel.find({foodPartner:id});
        console.log(videoByFoodPartner);
        
        if(!foodPartnerDetails){
            return null;
        }
        return {foodPartnerDetails,
            videoByFoodPartner
        };
    } 
    catch(err){
        throw new Error({message:err.message})
    }
    
}