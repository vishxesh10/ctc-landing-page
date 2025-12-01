import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo-container">
        <Link to="/" className="logo">
          <div className="company-name">
            <h1>Chitra Trading Company</h1>
            <p>Your Trusted Partner</p>
          </div>
        </Link>
        <div className="divider"></div>
        <div className="gemini-logo-container">
          <img 
            src="/images/images/Gemini_Generated_Image_wo3yg4wo3yg4wo3y.png" 
            alt="Gemini" 
            className="gemini-logo"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.style.display = 'none';
            }}
          />
        </div>
      </div>
      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#products">Products</a>
        <a href="#why-us">Why Us</a>
        <a href="#contact">Contact</a>
      </div>
      <button className="get-started">Get Started</button>
    </nav>
  );
};

export default Navbar;
