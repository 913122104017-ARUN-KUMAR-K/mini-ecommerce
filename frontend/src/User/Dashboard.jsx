import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Cart from "./Cart.jsx";
import Favourite from "./Favoutire.jsx";
import Orderdetail from "./Orderdetail.jsx";
import Profile from "./Profile.jsx";
import Usernav from "../Components/Usernav.jsx";
import Searchlist from "./Searchlist.jsx";
import ProductDetails from "./Productdetail.jsx";
import Home from "./Home.jsx"
import Userorder from "./Userorder.jsx";
export default function Dashboard() {

 


  return (
    
    <div>

      <Usernav/>

      
      <Routes>
        <Route path="/home" element={<Home/>}/>
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/favourite" element={<Favourite/>}/>
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/orderdetail" element={<Orderdetail/>}/>
        <Route path="/order" element={<Userorder/>}></Route>
      </Routes>
    

    </div>
  );
}