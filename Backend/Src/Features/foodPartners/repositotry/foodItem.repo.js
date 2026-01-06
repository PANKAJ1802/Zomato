import {foodModel} from "../model/food.model.js";


export let addFooditem=async(name,video_Url,description,foodPartner)=>{
    try{
        let newFoodItem= new foodModel({
            name:name,
            video:video_Url,
            description:description,
            foodPartner:foodPartner
        })
        await newFoodItem.save();
        console.log("item added succesfully");
        return newFoodItem;
    }
    catch(err){
        console.log(err.message);
        
    }
}

