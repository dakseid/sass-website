import React from 'react';
import './Navbar.css';


const Navbar: React.FC = () => {
    return (
        <nav className="navbar">
            <ul>
                <li>
                    <a href="#home">Home</a>
                </li>
                <li>
                    <a href="#about">About</a>
                </li>
                <li>
                    <a href="#services">Services</a>
                </li>
                <li>
                    <a href="#contact">Contact</a>
                </li>
            </ul>

        <button className="navbar-button">Register Now<span className="button-icon">
    {/* Right arrow SVG */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 36 36"
      stroke="Blue"
      width="15"
      height="10"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M17 8l4 4m0 0l-4 4m4-4H3"
      />
    </svg>
  </span></button>
  <div className="mobile-menu">☰</div>
        </nav>
    );
};

export default Navbar;