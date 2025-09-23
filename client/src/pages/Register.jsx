import React, { useState } from 'react'
import "../loginsignup.css";
import axios from "axios";



export default function Register() {
 
  const [data,setdata]=useState({
    username:"",
    email:"",
    password:""
  })
  const register = async (e) => {
    e.preventDefault();
  

    
    try {
      const { username, email, password } = data;
  
      if (!username || !email || !password) {
        alert("Please fill all fields!");
        return;
      }
  
      const response = await axios.post(
        "http://localhost:9000/ai/register",  
        { username, email, password }
      );
  
      console.log("Registration successful:", response.data);
      alert("User registered successfully!");

      window.location.href = "/login"; 
    } catch (error) {
      console.error(" Registration failed:", error.response?.data || error);
      alert("Registration failed!");
    }
  };
  let [action,setaction]=useState("register");
   

  
  return (

    <>
     
    <form onSubmit={register}>
    <div className="main">
            <header>
                <h1>{action}</h1>
            <div className="underline"></div>
            </header>
   
    <div  className="hero">
    <div className="first">
       <input type="text" placeholder='enter name' value={data.username} onChange={(e)=>setdata({...data, username: e.target.value})}/>
    </div>
    <div className="first">
       <input type="email" placeholder='enter email' value={data.email} onChange={(e)=>setdata({...data, email: e.target.value})}/>
    </div>
    <div className="first">
       <input type="password" placeholder='enter passwrod' value={data.password} onChange={(e)=>setdata({...data, password: e.target.value})}/>
    </div>
     <button type="submit" className='submit'>Register</button>
   
     </div>
     </div>
    </form >
    </>
  )
}

