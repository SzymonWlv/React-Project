import React from "react";
import "./Footer.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">

        <p className="footer-text">
          © {new Date().getFullYear()} Szymon Kacper Baraniecki — All Rights Reserved
        </p>

        <div className="footer-links">
          <a href="#home">HOME</a>
          <a href="#about">ABOUT</a>
          <a href="#projects">PROJECTS</a>
          <a href="#contact">CONTACT</a>
        </div>

        <div className="footer-socials">
          <a href="https://github.com/" target="_blank"><FaGithub /></a>
          <a href="https://linkedin.com/" target="_blank"><FaLinkedin /></a>
        </div> 
      </div>
    </footer>
  );
};

export default Footer;
