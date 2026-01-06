import "../../Styles/auth.css";
import {useState} from "react";
import axios from "axios"
import {useNavigate} from "react-router-dom";
const PartnerRegister = () => {
    let [name,setName]=useState("");
    let [email,setEmail]=useState("");
    let [password,setPassword]=useState("");
    let navigate=useNavigate();
    let handleSubmit=async (e)=>{
        e.preventDefault();
        try{
            let res=await axios.post("http://localhost:4300/api/foodPartner/register",{name,email,password})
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
        <h2>Food Partner Registration</h2>

        <input className="auth-input" placeholder="Restaurant Name" value={name} onChange={(e)=>setName(e.target.value)}/>
        <input className="auth-input" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <input className="auth-input" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)}/>

        <button className="auth-button" onClick={handleSubmit}>Register</button>

        <div className="auth-footer">
          Already registered? Login
        </div>
      </div>
    </div>
  );
};

export default PartnerRegister;
