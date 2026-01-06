import express from "express";
import {foodLiked} from "../controller/foodLikes.controller.js";
import {userAuthenticateToken} from "../../Users/middlewares/jwt.Auth.js";

let LikeRouter=express.Router();

LikeRouter.post("/likes",userAuthenticateToken,foodLiked);

export default LikeRouter;