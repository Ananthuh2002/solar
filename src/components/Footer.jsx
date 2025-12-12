import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      
      <div className="footer-top">

        {/* Column 1 */}
        <div className="footer-col">
          <h3 className="footer-title">SolarKerala</h3>
          <p className="footer-text">
            Leading solar solutions for homes, businesses, and industries in Kerala.
            We deliver clean, green and sustainable power for the future.
          </p>
        </div>

        {/* Column 2 */}
        <div className="footer-col">
          <h4 className="footer-subtitle">Quick Links</h4>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-col">
          <h4 className="footer-subtitle">Contact Us</h4>
          <p className="footer-text">📍 Kochi, Kerala, India</p>
          <p className="footer-text">📞 +91 96458 28282</p>
          <p className="footer-text">✉️ solarkerala@gmail.com</p>

          <div className="footer-social">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} SolarKerala. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
