import mongoose from "mongoose";

let foodSchema= new mongoose.Schema({
    name:{
        type:String,
        requuired:true
    },
    video:{
        type:String,
        required:true
    },
    description:{
        type:String
    },
    foodPartner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"foodPartner"
    },
    likeCount:{
        type:Number,
        default:0
    }
})

export let foodModel= mongoose.model("food",foodSchema);