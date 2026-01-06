import "../../Styles/auth.css";
import {useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router-dom";
const PartnerLogin = () => {
    let [email,setEmail]=useState("");
    let [password,setPassword]=useState("");
    let navigate=useNavigate();
    let handleSubmit=async (e)=>{
        e.preventDefault();
        try{
            let res= await axios.post("http://localhost:4300/api/foodPartner/login",{email,password},{withCredentials:true});
            console.log(res.data);
            navigate("/items");
        }
        catch(err){
            console.log(err.message);
            
        }
    }
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Food Partner Login</h2>

        <input className="auth-input" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        <input className="auth-input" placeholder="Password" type="password" onChange={(e)=>setPassword(e.target.value)}/>

        <button className="auth-button" onClick={handleSubmit}>Login</button>

        <div className="auth-footer">
          New partner? Register
        </div>
      </div>
    </div>
  );
};

export default PartnerLogin;
