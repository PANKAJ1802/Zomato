import express from "express";
import {savePost} from "../Controller/save.controller.js";
import {userAuthenticateToken} from "../../Users/middlewares/jwt.Auth.js";
let savePostRoute= express.Router();

savePostRoute.post("/save",userAuthenticateToken,savePost);

export default savePostRoute;