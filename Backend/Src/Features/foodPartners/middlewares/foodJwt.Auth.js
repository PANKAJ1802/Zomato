import jwt from "jsonwebtoken";
import {foodpartnerModel} from "../model/foodPartner.model.js";

export let foodPartnerAuthenticate= async(req,res,next)=>{
    let {jwtToken}= req.cookies;
    if(!jwtToken){
        return res.status(401).send("Accesss Denied")
    }
    try{
    let decode=jwt.verify(jwtToken,process.env.JWT_FoodPartner);
    let foodPartner=await foodpartnerModel.findById(decode.id);

    req.foodPartner=foodPartner;
    next();
    }
    catch(err){
        return res.status(401).send("Inavlid Token")
    }
}