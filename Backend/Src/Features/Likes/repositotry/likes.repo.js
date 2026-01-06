import likeItem from "../model/user.likes.js";
import {foodModel} from "../../foodPartners/model/food.model.js";

export const itemLikes= async (user_id,food_id)=>{
    try{
        let isAlreadyLike= await likeItem.findOne({user:user_id,food:food_id});
        if(isAlreadyLike){
            await likeItem.deleteOne({user:user_id,food:food_id})
            await foodModel.findByIdAndUpdate(food_id,{
                $inc:{likeCount:-1}
            })
           return {action:"unlike"};
        }
         await likeItem.create({
            user:user_id,
            food:food_id
        })
        await foodModel.findByIdAndUpdate(food_id,{
            $inc:{likeCount:1}
        })

        return {action:"like"};
    }
    catch(err){
        console.log(err.message);
        
    }
}