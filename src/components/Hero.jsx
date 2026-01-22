import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Predict,<br />
            Prevent,<br />
            <span className="hero-title-accent">Quit.</span>
          </h1>
          
          <p className="hero-description">
            Quitifi is the AI-powered system that predicts your cravings before they happen, giving you back control over your health.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary">Join our beta waitlist</button>
            <button className="btn-secondary">Contact Us</button>
          </div>
        </div>

        <div className="hero-image">
          <div className="phone-mockup">
            <div className="phone-screen">
              <div className="app-preview">
                <div className="app-header">
                  <span className="days-badge">14 Days Smoke-Free</span>
                </div>
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-value">260 QR</div>
                    <div className="stat-label">Money Saved</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">280</div>
                    <div className="stat-label">Cigarettes Avoided</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">85%</div>
                    <div className="stat-label">Lung Health</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-value">CO Level</div>
                    <div className="stat-label">Reduction</div>
                  </div>
                </div>
                <div className="streak-card">
                  <div className="streak-label">Streak</div>
                  <div className="streak-value">2 Weeks</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
