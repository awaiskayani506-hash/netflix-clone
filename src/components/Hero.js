import React from 'react';
import './Hero.css';

function Hero() {
  // Inline style mein background image add karein
  const heroStyle = {
    background: "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7))",
    backgroundImage: `url('${process.env.PUBLIC_URL}/images/hero-bg.jpg')`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    backgroundBlendMode: 'overlay',
    minHeight: '100vh',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center'
  };

  return (
    <section className="hero" style={heroStyle}>
      <div className="hero-content">
        <h1>Unlimited movies, TV shows and more</h1>
        <p>Watch anywhere. Cancel anytime.</p>
        
        <form className="email-form">
          <h3>Ready to watch? Enter your email to create or restart your membership.</h3>
          <div className="form-input">
            <input 
              type="email" 
              placeholder="Email address" 
              required 
            />
            <button type="submit">
              Get Started <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Hero;