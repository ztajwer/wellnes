import React, { useState } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";
import "../Css/Footer.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setMessage("Please enter a valid email address.");
    } else {
      setMessage("Thank you for subscribing!");
      setEmail("");
    }
  };

  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-about">
          <img src="./logo.png" alt="" height={"80px"}/>
          <br />
          <p>
            Empowering Wellness Through Technology. Building the future of
            health connected, intelligent, and human-centered.
          </p>
        </div>

        {/* Middle: Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <a href="#about">About Wellnex</a>
            </li>
            <li>
              <a href="#apps">Our Apps</a>
            </li>
            <li>
              <a href="#why">Why Wellnex</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>info@wellnexsystems.com</p>
          <p>www.wellnexsystems.com</p>
          <p>Karachi, Pakistan</p>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h3>Stay Connected</h3>
          <p>Be the first to experience the full Wellnex platform.</p>
          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Subscribe</button>
          </form>
          {message && <span className="footer-message">{message}</span>}

          <div className="footer-social">
            <a href="https://web.facebook.com/">
              <FaFacebookF />
            </a>
            <a href="https://x.com/">
              <FaTwitter />
            </a>
            <a href="https://www.linkedin.com/">
              <FaLinkedinIn />
            </a>
            <a href="https://www.instagram.com/">
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © 2025 Wellnex Systems. All rights reserved.
      </div>
    </footer>
  );
}
