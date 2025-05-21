import React from "react";
import "./Footer.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-sections">
          {/* About Us */}
          <div className="footer-column">
            <h3>About Us</h3>
            <p>
              Restaurant offers a cozy atmosphere, friendly service, and a
              mouthwatering menu. Featuring locally sourced ingredients and
              creative dishes.
            </p>
            <div className="social-icons">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"><FaFacebookF /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"><FaYoutube /></a>
            </div>
          </div>

          <div className="footer-column">
            <h3>Best Menus</h3>
            <ul className="footer-list">
              <li>➤ Chicken Burger</li>
              <li>➤ Brief Pizza</li>
              <li>➤ Fresh Vegetables</li>
              <li>➤ Sea Foods</li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Opening Hours</h3>
            <ul className="footer-list">
              <li><FaClock /> Mon-Fri: 10:00 AM - 10:00 PM</li>
              <li><FaClock /> Saturday: 10:00 AM - 11:00 PM</li>
              <li><FaClock /> Sunday: 12:00 PM - 9:00 PM</li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Contact Us</h3>
            <ul className="footer-list">
              <li><FaMapMarkerAlt /> Rd, vadodara</li>
              <li><FaPhone /> +91 9998586953</li>
              <li><FaEnvelope /> contact@foody.com</li>
            </ul>
          </div>
        </div>

        <div className="footer-newsletter">
          <h3>Subscribe to Our Newsletter</h3>
          <div className="newsletter-input">
            <input type="email" placeholder="Email Address" />
            <button>Subscribe</button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Copyright © 2025 All Rights Reserved Foody</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
