import {postDetails,getDetails,userLoggedOut} from "../Controllers/user.controller.js";
import express from "express";

let userRouter=express.Router();


userRouter.post("/register",postDetails);
userRouter.route("/login").post(getDetails);
userRouter.get("/logout",userLoggedOut);
export default userRouter;