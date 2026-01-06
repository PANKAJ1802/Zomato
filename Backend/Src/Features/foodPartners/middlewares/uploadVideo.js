import multer from "multer";
import cloudinary from "../../../Services/storage.service.js";

let storage= multer.memoryStorage();

export const upload =multer({storage});

export const uploadVideoToCloudinary=async(req,res,next)=>{
    try{
        if(!req.file){
            return res.status(400).send("No file Uploaded");
        }
        const result= await new Promise((resolve,reject)=>{
            let stream= cloudinary.uploader.upload_stream({
                resource_type:"video",
                folder:"videos"
            },(err,uploadResult)=>{
                if(err) reject(err)
                else resolve(uploadResult)
            })
            stream.end(req.file.buffer);
        })
        
        req.videoUrl=result.secure_url;
        req.videoId= result.public_id;
        console.log("Uploaded to Cloudinary:", result);
        next();
    }
    catch(err){
        console.log(err.message);
        res.status(500).send("upload failed");
        
    }
}