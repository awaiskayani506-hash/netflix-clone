import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1>Unlimited movies, TV shows and more</h1>
        <p>Watch anywhere. Cancel anytime.</p>
        <p className="ready-text">
          Ready to watch? Enter your email to create or restart your membership.
        </p>
        <div className="email-form">
          <input type="email" placeholder="Email address" />
          <button className="get-started-btn">Get Started</button>
        </div>
      </div>
    </header>
  );
};

export default Header;