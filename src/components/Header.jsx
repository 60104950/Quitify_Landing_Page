import React from 'react';
import './Header.css';

const Header = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <div className="logo-circle">
            <span className="logo-text">Q</span>
          </div>
          <span className="logo-name">QuitiFi</span>
        </div>
        
        <nav className="nav-menu">
          <button onClick={() => scrollToSection('how-it-works')} className="nav-link">
            How It Works
          </button>
          <button onClick={() => scrollToSection('why-quitifi')} className="nav-link">
            Why Quitifi
          </button>
          <button onClick={() => scrollToSection('our-team')} className="nav-link">
            Our Team
          </button>
        </nav>

        <button className="cta-button">Get Started</button>
      </div>
    </header>
  );
};

export default Header;
