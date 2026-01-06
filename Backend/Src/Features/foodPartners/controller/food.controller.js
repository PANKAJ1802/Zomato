import {addFooditem} from "../repositotry/foodItem.repo.js";
import {foodModel} from "../model/food.model.js";
export let foodItemcreated= async(req,res)=>{
    try{
        console.log(req.body);
        console.log(req.file);//for video-audio file
       
         let {name,description}=req.body;
         let video_Url = req.videoUrl;
         if(!name||!video_Url||!description){
            return res.status(400).send("All feilds are required");
         }
         let foodPartner= req.foodPartner._id;
        //  let video_Url= req.videoUrl?{
        //     url: req.videoUrl,
        //     publicId: req.videoId
        //     } : null;
         let itemAdded= await addFooditem(name,video_Url,description,foodPartner);
         console.log(itemAdded);
         if(!itemAdded){
            return res.status(401).send("item not added")
         }
         else{
            return res.status(201).json({message:"Item added successfully"})
         }
         
    }
    catch(err){
        console.log(err.message);
        
    }
}

export let getFoodItemDetails= async(req,res)=>{
    try{
        let foodItem= await foodModel.find({});
        return res.status(201).json({
            message:"All food item fecthed sucessfully",
            foodItem
        })
    }
    catch(err){
        console.log(err.message);
        
    }
}


