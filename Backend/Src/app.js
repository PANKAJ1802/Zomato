//create the server

import express from "express";
import cookieParser from "cookie-parser";
import userRouter from "./Features/Users/Routes/user.routes.js";
import foodPartnerRoutes from "./Features/foodPartners/Routers/foodPartner.routes.js";
import foodRouter from "./Features/foodPartners/Routers/foodItem.route.js";
import savePostRoute from "./Features/SaveFReels/Routes/save.router.js";
import LikeRouter from "./Features/Likes/Router/like.route.js";
import cors from "cors";
export let app= express();
app.use(express.json());
app.use( express.urlencoded({extended:true}))
app.use(cors({
    origin:"http://localhost:5174",
    credentials:true
}));
app.use(cookieParser());
app.use("/api/user",userRouter);
app.use("/api/foodPartner",foodPartnerRoutes);
app.use("/api/foodItem",foodRouter);
app.use("/reels",savePostRoute);
app.use("/likeReels",LikeRouter);