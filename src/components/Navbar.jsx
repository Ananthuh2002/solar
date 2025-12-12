import React, { useState, useEffect } from "react";
import "./Navbar.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone, faBars, faTimes } from '@fortawesome/free-solid-svg-icons';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className={`main-navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-container">
        {/* Logo */}
        <a href="#home" className="navbar-logo">
          <span className="logo-text">ATUA</span>
          <span className="logo-subtitle">TECHNICAL CORPORATE LLP</span>
        </a>

        {/* Menu */}
        <ul className={`navbar-menu ${isOpen ? "active" : ""}`}>
          <li><a href="#home" onClick={handleLinkClick}>Home</a></li>
          <li><a href="#services" onClick={handleLinkClick}>Services</a></li>
          <li><a href="#about" onClick={handleLinkClick}>About</a></li>
          <li><a href="#contact" onClick={handleLinkClick}>Contact</a></li>
        </ul>

        {/* Contact Section */}
        <div className="navbar-right">
          <div className="contact-info">
            <a href="mailto:solar@gmail.com" className="contact-item">
              <FontAwesomeIcon icon={faEnvelope} className="contact-icon" />
              <span className="contact-text">solar@gmail.com</span>
            </a>
            <a href="tel:9645828" className="contact-item">
              <FontAwesomeIcon icon={faPhone} className="contact-icon" />
              <span className="contact-text">9645828</span>
            </a>
          </div>
          <a href="#contact" className="cta-button">
            Get Quote
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button 
          className={`navbar-hamburger ${isOpen ? "active" : ""}`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <FontAwesomeIcon icon={isOpen ? faTimes : faBars} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
