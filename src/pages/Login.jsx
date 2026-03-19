// import {useState} from "react";
// import axios from "axios";
// import {useNavigate} from "react-router-dom";

// const API="http://localhost:5000/api/admin/login";

// export default function Login(){

//  const [email,setEmail]=useState("");
//  const [password,setPassword]=useState("");
//  const navigate=useNavigate();

//  const login=async(e)=>{
//   e.preventDefault();

//   try{

//    const res=await axios.post(API,{email,password});

//    localStorage.setItem("token",res.data.token);

//    navigate("/admin");

//   }catch{
//    alert("Invalid login");
//   }
//  };

//  return(

// <div className="login-container">

// <h2>Admin Login</h2>

// <form onSubmit={login}>

// <input
//  placeholder="Email"
//  value={email}
//  onChange={e=>setEmail(e.target.value)}
// />

// <input
//  type="password"
//  placeholder="Password"
//  value={password}
//  onChange={e=>setPassword(e.target.value)}
// />

// <button>Login</button>

// </form>

// </div>

//  )

// }

import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./login.css";

const API="https://yono-0fu1.onrender.com/api/admin/login";

export default function Login(){

 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const navigate=useNavigate();

 const login=async(e)=>{
  e.preventDefault();

  try{

   const res=await axios.post(API,{email,password});

   localStorage.setItem("token",res.data.token);

   navigate("/admin");

  }catch{
   alert("Invalid login");
  }
 };

 return(

<div className="login-page">

 <div className="login-card">

   <h2 style={{color:"#c20505ff"}}>Admin Login</h2>
   <p className="subtitle">Manage your Yono App Store</p>

   <form onSubmit={login}>

    <input
     type="email"
     placeholder="Email"
     value={email}
     onChange={e=>setEmail(e.target.value)}
    />

    <input
     type="password"
     placeholder="Password"
     value={password}
     onChange={e=>setPassword(e.target.value)}
    />

    <button type="submit">Login</button>

   </form>

 </div>

</div>

 )
}