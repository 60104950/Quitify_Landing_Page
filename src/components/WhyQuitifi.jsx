import React from 'react';
import './WhyQuitifi.css';

const WhyQuitifi = () => {
  return (
    <section className="why-quitifi" id="why-quitifi">
      <div className="why-container">
        <h2 className="why-title">The Smarter Way to Quit</h2>
        <p className="why-subtitle">See how Quitifi compares to traditional methods.</p>

        <div className="comparison-table">
          <div className="table-header">
            <div className="header-cell">Feature</div>
            <div className="header-cell highlight">Quitifi</div>
            <div className="header-cell">Patches / Gum</div>
            <div className="header-cell">Generic Apps</div>
          </div>

          <div className="table-row">
            <div className="feature-cell">AI Craving Prediction</div>
            <div className="value-cell highlight">
              <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <div className="value-cell">
              <svg className="cross-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </div>
            <div className="value-cell">
              <svg className="cross-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </div>
          </div>

          <div className="table-row">
            <div className="feature-cell">Real-Time Coaching</div>
            <div className="value-cell highlight">
              <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <div className="value-cell">
              <svg className="cross-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </div>
            <div className="value-cell">
              <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
          </div>

          <div className="table-row">
            <div className="feature-cell">Biometric Integration</div>
            <div className="value-cell highlight">
              <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <div className="value-cell">
              <svg className="cross-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </div>
            <div className="value-cell">
              <svg className="cross-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </div>
          </div>

          <div className="table-row">
            <div className="feature-cell">Personalized Interventions</div>
            <div className="value-cell highlight">
              <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <div className="value-cell">
              <svg className="cross-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </div> 
            <div className="value-cell">
              <svg className="cross-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </div>
          </div>

          <div className="table-row">
            <div className="feature-cell">Community Support</div>
            <div className="value-cell highlight">
              <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <div className="value-cell">
              <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <div className="value-cell">
              <svg className="check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyQuitifi;
