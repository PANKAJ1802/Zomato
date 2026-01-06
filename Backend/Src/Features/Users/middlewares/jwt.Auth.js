import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";

export let userAuthenticateToken= async(req,res,next)=>{
    console.log("AUTH CHECK → cookies:", req.cookies);
    let {jwtToken}=req.cookies;
    if(!jwtToken){
        return res.status(401).send("Access denied");
    }
    try{
        let decode= jwt.verify(jwtToken,process.env.JWT_SECRET);
        let user= await userModel.findById(decode.id);
        req.user=user;
        next();
    }
    catch(err){
        return res.status(401).json({
            message:"invalid tokken"
        })
    }
}