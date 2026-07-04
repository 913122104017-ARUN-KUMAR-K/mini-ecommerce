import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom';
export default function AdminRoutes({children}) {
    
    const token=localStorage.getItem("token");
    const role=localStorage.getItem("role");
    if(!token||role!=="admin"){
        return <Navigate to="/"/>;
    }
        
  return children;
}
