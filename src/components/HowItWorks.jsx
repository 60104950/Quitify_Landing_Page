import React from 'react';
import './HowItWorks.css';

const HowItWorks = () => {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="section-container">
        <div className="content-left">
          <h2 className="section-title">Quit Smoking<br />Before the Craving<br />Hits.</h2>
          
          <p className="section-intro">
            Quitifi uses AI + biometrics to predict your next craving and stop it in real-time.
          </p>

          <div className="stats-highlight">
            <div className="stat-item">
              <span className="stat-number">85%</span> of people relapse due to cravings they can't control
            </div>
          </div>

          <p className="comparison-text">
            Most apps are reactive, <span className="highlight-text">Quitifi is predictive.</span>
          </p>

          <p className="intervention-text">
            We intervene when your body shows the signs, <span className="highlight-text">before</span> you reach for vape.
          </p>
        </div>

        <div className="content-right">
          <h3 className="steps-title">How it Works</h3>
          
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4 className="step-title">Detect</h4>
                <p className="step-description">Wearable reads your vitals: BPM, EDA, movement</p>
              </div>
            </div>

            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4 className="step-title">Predict</h4>
                <p className="step-description">AI model recognizes craving patterns</p>
              </div>
            </div>

            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4 className="step-title">Intervene</h4>
                <p className="step-description">Sends notification or plays audio, breathing guide, etc</p>
              </div>
            </div>
          </div>

          <div className="cta-box">
            <h4 className="cta-title">Join our early access.</h4>
            <p className="cta-subtitle">Be the first to break free, with Quitifi.</p>
            <button className="btn-join">Join Waitlist</button>
          </div>

          <div className="difference-section">
            <h4 className="difference-title">What Makes Us Different</h4>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
