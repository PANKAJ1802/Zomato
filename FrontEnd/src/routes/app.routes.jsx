import {BrowserRouter as Router, Route, Routes} from "react-router-dom";
import UserRegister from "../pages/auth/userRegistration.jsx";
import UserLogin from "../pages/auth/userLogin.jsx";
import PartnerRegister from "../pages/auth/foodPartnerRegistration.jsx";
import PartnerLogin from "../pages/auth/foodpartnerLogin.jsx";
import Home from "../pages/General/Home.jsx";
import CreateFood from "../pages/foodPartner/createFood.jsx";
import Profile from "../pages/foodPartner/profile.jsx";
import FoodSuccess from "../pages/foodPartner/successFood.jsx";
export const AppRoutes=()=>{
    return(
        <Router>
        <Routes>
            <Route path="/user/registration" element={<UserRegister/>}/>
            <Route path="/user/login" element={<UserLogin/>}/>
            <Route path="/foodpartner/registration" element={<PartnerRegister/>}/>
            <Route path="/foodPartner/login" element={<PartnerLogin/>}/>
            <Route path="/home" element={<Home/>}/>
            <Route path="/items" element={<CreateFood/>}/>
            <Route path="/food-partner/:id" element={<Profile/>}/>
            <Route path="/foodSucess" element={<FoodSuccess/>}/>
        </Routes>
        </Router>
    )
}