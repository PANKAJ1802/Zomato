import {postFoodPartnertDetails,partnerLoginDetails,foodPartnerDetails} from "../repositotry/foodPartnet.repo.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export let postFoodPartnerDetails= async(req,res)=>{
    try{
        let {name,email,password,Business_Name,Address}=req.body;
        if(!name||!email||!password||!Business_Name||!Address){
            return res.status(401).send("all feilds are required")
        }
        
        
        let hashpassword= await bcrypt.hash(password,12)
        let user= await postFoodPartnertDetails(name,email,hashpassword,Business_Name,Address)
        if(user.error){
            return res.status(401).send(user.error);
        }
        return res.status(201).send("user registered succesfully");
    }
    catch(err){
        console.log(err.message);
    }
}

export let foodPartnerLoginDetails= async (req,res)=>{
    try{
        let {email,password}=req.body;
        if(!email||!password){
            return res.status(401).send("all feilds are required")
        }
        let foodPartner= await partnerLoginDetails(email,password);
        let token= jwt.sign({id:foodPartner._id},process.env.JWT_FoodPartner,{expiresIn:"2h"});
        res
        .cookie("jwtToken",token,{maxAge:2*60*60*2000})
        .json({
            success:true,
            message:"Login successfuly"
        })
    }
    catch(err){
        console.log(err.message);
        
    }
}


export let foodPartnerLogout= async(req,res)=>{
    res.clearCookie('jwtToken');
    res.status(200).json({
        message:"Food partner succesfully logout"
    })
}

export let getFoodPartnerById= async(req,res)=>{
    let {id}=req.params;
    let foodPartner=await foodPartnerDetails(id);
    if(!foodPartner){
        return res.status(401).send("No food Partner found with this id")
    }
    return res.status(200).json({foodPartner:foodPartner,message:"Food Partner details found successfully"})
}


