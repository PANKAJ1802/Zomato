import "../../Styles/auth.css";
import axios from "axios";
import {useState} from "react";

const UserRegister = () => {
   const [name,setName]=useState("");
   const [email,setEmail]=useState("");
   const [password,setPassword]=useState("");
   
   let handleSubmit=async(e)=>{
        e.preventDefault()
        try{
            let res= await axios.post("http://localhost:4300/api/user/register",{name,email,password})
            console.log(res.data);
            setName("");
            setEmail("");
            setPassword("")
        }
        catch(err){
            console.log(err.message);
            
        }
   
    }
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>User Registration</h2>

        <input className="auth-input" placeholder="Name" onChange={(e)=>setName(e.target.value)} value={name}/>
        <input className="auth-input" placeholder="Email" onChange={(e)=>{setEmail(e.target.value)}} value={email} />
        <input className="auth-input" placeholder="Password"  type="password" onChange={(e)=>{setPassword(e.target.value)}} value={password}/>

        <button className="auth-button" onClick={handleSubmit}>Register</button>

        <div className="auth-footer">
          Already have an account? Login
        </div>
      </div>
    </div>
  );
};

export default UserRegister;
