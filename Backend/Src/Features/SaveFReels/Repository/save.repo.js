import saveSchema from "../Model/save.model.js";

export let SaveFoodPost= async(user,food_id)=>{
    try{
        let isAlreadySaved= await saveSchema.findOne({user:user._id,food:food_id});
        if(isAlreadySaved){
            await saveSchema.findByIdAndDelete(food_id);
            return {action:"Deleted"};
        }
        await saveSchema.create({
            user:user._id,
            food:food_id
        })
        return{action:"Saved"}
    }
    catch(err){
        console.log(err.message);
        
    }
}