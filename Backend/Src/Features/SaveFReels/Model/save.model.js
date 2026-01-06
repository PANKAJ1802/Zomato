import mongoose from "mongoose";

let savemodel= new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
    food:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'food',
        required:true  
    }
},{
    timestamps:true
}
)

let saveSchema= mongoose.model("save",savemodel);

export default saveSchema;