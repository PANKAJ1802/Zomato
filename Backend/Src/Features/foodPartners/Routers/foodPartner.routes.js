import {postFoodPartnerDetails,foodPartnerLoginDetails,foodPartnerLogout,getFoodPartnerById} from "../controller/foodPartner.controller.js";
import {foodPartnerAuthenticate} from "../middlewares/foodJwt.Auth.js";
import express from "express";

let foodPartnerRoutes= express.Router();

foodPartnerRoutes.post("/register",postFoodPartnerDetails);
foodPartnerRoutes.post("/login",foodPartnerLoginDetails);
foodPartnerRoutes.route("/logout").get(foodPartnerLogout);
foodPartnerRoutes.get("/:id",foodPartnerAuthenticate,getFoodPartnerById)
export default foodPartnerRoutes;
