import express from "express";
import {foodItemcreated} from "../controller/food.controller.js";
import {foodPartnerAuthenticate} from "../middlewares/foodJwt.Auth.js";
import {upload, uploadVideoToCloudinary} from "../middlewares/uploadVideo.js";
import {userAuthenticateToken} from "../../Users/middlewares/jwt.Auth.js";
import {getFoodItemDetails} from "../controller/food.controller.js";

let foodRouter=express.Router();


foodRouter.post("/item",foodPartnerAuthenticate,upload.single("video"),uploadVideoToCloudinary,foodItemcreated);
foodRouter.get("/view",userAuthenticateToken,getFoodItemDetails);
//foodRouter.post("/like",userAuthenticateToken,foodLiked)
export default foodRouter;

