import mongoose from "mongoose";

let LikeModel= new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    food:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"food",
        required:true
    }
},{
    timestamps:true
});

let likeItem = mongoose.model("likeitem",LikeModel);

export default likeItem;