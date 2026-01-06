import {itemLikes} from "../repositotry/likes.repo.js";


export const foodLiked=async(req,res)=>{
    try{
        let {food_id}=req.body;
        let user= req.user;
        let userlikeItem= await itemLikes(user._id,food_id);
        res.status(200).json({
            success:true,
            message:`item ${userlikeItem.action} succesfully`
        })   
        
    }
    
    catch(err){
        console.log(
            err.message
        );
        
    }
}