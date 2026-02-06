import { useState } from "react";
import { LOGO_URL } from "../Utils/constants";
import {useState} from 'react';
import { Link } from "react-router-dom";

const Header = () => {
  // const btnname = "login";

  // const [btnName]

  return (
    <div className="navbar">
      <div className="Logo-Container">
        <img src={LOGO_URL} />
      </div>

      <div className="nav-item">
        <link to='/'>Home</link>
        <link to='/concact'>Contact</link>
        <link to='/about'>About Us</link>
        <link to='/'>Cart</link>
       
        
        <button className="login" onClick={() => (btnname = Logout)}>
          {/* {btnname} */}
        </button>
      </div>
    </div>
  );
};

export default Header;
