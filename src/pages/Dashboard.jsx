import { useEffect, useState } from "react";
import axios from "axios";
import AppForm from "../components/AppForm";
import AppList from "../components/AppList";
import "../App.css";

const API = "https://yono-0fu1.onrender.com/api/apps";

export default function Dashboard(){

 const [apps,setApps]=useState([]);
 const [editing,setEditing]=useState(null);

 const fetchApps=async()=>{
  const res=await axios.get(API);
  setApps(res.data);
 }
 const logout=()=>{
 localStorage.removeItem("token");
 window.location="/admin/login";
};

 useEffect(()=>{
  fetchApps();
 },[]);

 const deleteApp=async(id)=>{
  await axios.delete(`${API}/${id}`);
  fetchApps();
 }

 const editApp=(app)=>{
  setEditing(app);
 }

 const refresh=()=>{
  fetchApps();
  setEditing(null);
 }

 return(

<div className="admin-layout">

 {/* SIDEBAR */}

 <div className="sidebar">

   <h2>Yono Admin</h2>

   <ul>
     <li className="active">Dashboard</li>
     <li>Apps</li>
     <li>Analytics</li>
     <li>Settings</li>
   </ul>

 </div>


 {/* MAIN AREA */}

 <div className="main-area">

   <div className="topbar">
     <h1>Admin Dashboard</h1>
     <button onClick={logout}>Logout</button>
   </div>

   <div className="content">

     <div className="form-area">
       <AppForm refresh={refresh} editing={editing}/>
     </div>

     <div className="list-area">
       <AppList
        apps={apps}
        deleteApp={deleteApp}
        editApp={editApp}
       />
     </div>

   </div>

 </div>

</div>

 )
}