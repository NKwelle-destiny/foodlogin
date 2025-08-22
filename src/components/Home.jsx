import React from "react";
import './Home.css';
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cart from "./Cart";
function Home(){
   const navigate =useNavigate(); 
    return (
        <div className="App">
<div className="head">
    <div className="App-logo">Mallah</div>
    <div className="links">
        <a href="#">About</a>
        <a href="#">catergories</a>
        <a href="#" onClick={()=>navigate('/Cart')}>menu</a>
        <a href="#">home</a>
    </div>
    <div className="social-links">
        <span className="socail-link">ic</span>
        <span className="socail-link">ic</span>
        <span className="socail-link">ic</span>
    </div>
</div>
        </div>
    );
}
export default Home;