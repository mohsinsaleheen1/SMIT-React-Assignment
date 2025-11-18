import React from "react";
import '../App.css'
const Navbar = () => {
  return (
    <>
      <div className="header">
        <div className="logo">
          <h1>Navbar</h1>
        </div>
        <ul className="navbar">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">About Us</a>
          </li>
          <li>
            <a href="#">Services</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Navbar;
