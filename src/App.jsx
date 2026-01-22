import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import WhyQuitifi from './components/WhyQuitifi';
import OurTeam from './components/OurTeam';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <Hero />
      <HowItWorks />
      <WhyQuitifi />
      <OurTeam />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;
