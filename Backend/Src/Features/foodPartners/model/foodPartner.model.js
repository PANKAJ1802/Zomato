import mongoose from "mongoose";

let foodPartnerSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    Business_Name:{
        type:String,
        required:true,
        unique:true
    },
    Address:{
        type:String,
        rquired:true
    }
})

export let foodpartnerModel= mongoose.model("foodPartner",foodPartnerSchema);