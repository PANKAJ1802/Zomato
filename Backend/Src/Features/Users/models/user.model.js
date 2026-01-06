import mongoose from "mongoose";

let userSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true
    }
},
{
    timestamps:true
});

let userModel= mongoose.model("User",userSchema);

export default userModel;