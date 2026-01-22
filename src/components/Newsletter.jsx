import React, { useState } from 'react';
import './Newsletter.css';

const Newsletter = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle email submission here
    console.log('Email submitted:', email);
    alert('Thank you for signing up!');
    setEmail('');
  };

  return (
    <section className="newsletter">
      <div className="newsletter-container">
        <div className="newsletter-card">
          <h2 className="newsletter-title">Join the Movement</h2>
          <p className="newsletter-subtitle">
            Get early access, updates, and exclusive content to help you on your journey.
          </p>

          <form onSubmit={handleSubmit} className="newsletter-form">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="email-input"
            />
            <button type="submit" className="submit-button">
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
