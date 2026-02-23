import React, { useState } from "react";
import "./Navbar.css";

// Creating functional component for Navbar | State to track if mobile menu is open or closed
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar-container">
      
      {/* Desktop menu */}
      <ul className={`nav-menu ${menuOpen ? "active" : ""}`}> {/* Conditional class to show/hide menu based on state */}
        <li className="scale-on-hover"><a href="#home">HOME</a></li>
        <li className="scale-on-hover"><a href="#about">ABOUT</a></li>
        <li className="scale-on-hover"><a href="#projects">PROJECTS</a></li>
        <li className="scale-on-hover"><a href="#contact">CONTACT</a></li>
      </ul>

      {/* Mobile menu - "onClick - React event handler - runs when button is pressed" */}
      <button className="nav-mobile" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
    </nav>
  );
};

export default Navbar;
