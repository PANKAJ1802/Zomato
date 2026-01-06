import {SaveFoodPost} from "../Repository/save.repo.js";

export let savePost= async(req,res)=>{
    try{
        let {food_id}= req.body;
        let user=req.user;
        let response= await SaveFoodPost(user._id,food_id);
        res.status(200).send(`Post ${response.action} succesfully`)
    }
    catch(err){
        console.log(err.message);
        
    }
}