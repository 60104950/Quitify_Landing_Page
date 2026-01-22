import React from 'react';
import './OurTeam.css';

const OurTeam = () => {
  return (
    <section className="our-team" id="our-team">
      <div className="team-container">
        <h2 className="team-title">Meet Our Founder</h2>
        <p className="team-subtitle">The visionary leader dedicated to amplifying your life.</p>

        <div className="founder-card">
          <div className="founder-image">
            <div className="image-placeholder">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
          </div>

          <h3 className="founder-name">Fadi Muhammed</h3>
          <p className="founder-title">Founder & CEO</p>

          <p className="founder-bio">
            Driven by a personal mission to empower individuals to reclaim their health, Fadi founded Quitifi to merge cutting-edge AI with compassionate, real-time support, creating a truly predictive and effective path to a smoke-free life.
          </p>

          <button className="btn-linkedin">
            <svg className="linkedin-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
            </svg>
            Connect on LinkedIn
          </button>
        </div>
      </div>
    </section>
  );
};

export default OurTeam;
