import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-logo">
          <div className="footer-logo-circle">
            <span className="footer-logo-text">Q</span>
          </div>
          <span className="footer-logo-name">QuitiFi</span>
        </div>

        <nav className="footer-nav">
          <a href="#privacy" className="footer-link">Privacy Policy</a>
          <a href="#terms" className="footer-link">Terms of Service</a>
          <a href="#contact" className="footer-link">Contact Us</a>
        </nav>

        <p className="footer-copyright">
          © {currentYear} Quitifi. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
