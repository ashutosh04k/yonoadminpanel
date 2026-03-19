import {BrowserRouter,Routes,Route} from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App(){

 return(

<BrowserRouter>

<Routes>

<Route path="/admin/login" element={<Login/>}/>

<Route
 path="/admin"
 element={
  <ProtectedRoute>
   <Dashboard/>
  </ProtectedRoute>
 }
/>

</Routes>

</BrowserRouter>

 )

}