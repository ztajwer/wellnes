import React, { useState } from "react";
import "../Css/Navbar.css";
import {
  FaLeaf,
  FaHome,
  FaInfoCircle,
  FaMobileAlt,
  FaHeartbeat,
  FaForward,
  FaComments,
  FaEnvelope,
  FaBars,
} from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  const handleLinkClick = (link) => {
    setActiveLink(link);
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <img src="./logo.png" alt="" />
      </div>

      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        <FaBars />
      </div>

      <div className={`nav-links ${menuOpen ? "show" : ""}`}>
        <a
          href="#home"
          className={activeLink === "home" ? "active" : ""}
          onClick={() => handleLinkClick("home")}
        >
         Home
        </a>
        <a
          href="#about"
          className={activeLink === "about" ? "active" : ""}
          onClick={() => handleLinkClick("about")}
        >
         About
        </a>
        <a
          href="#apps"
          className={activeLink === "apps" ? "active" : ""}
          onClick={() => handleLinkClick("apps")}
        >
         Apps
        </a>
        <a
          href="#why"
          className={activeLink === "why" ? "active" : ""}
          onClick={() => handleLinkClick("why")}
        >
          Why Wellnex
        </a>
        <a
          href="#next"
          className={activeLink === "next" ? "active" : ""}
          onClick={() => handleLinkClick("next")}
        >
          Coming Next
        </a>
        <a
          href="#testimonials"
          className={activeLink === "testimonials" ? "active" : ""}
          onClick={() => handleLinkClick("testimonials")}
        >
          Testimonials
        </a>
        <a
          href="#contact"
          className={activeLink === "contact" ? "active" : ""}
          onClick={() => handleLinkClick("contact")}
        >
           Contact
        </a>
      </div>
    </nav>
  );
};
export default Navbar;
