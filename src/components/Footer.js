import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-top">
          Questions? Call <a href="tel:000-800-919-1694">000-800-919-1694</a>
        </p>
        
        <div className="footer-links">
          <div className="links-column">
            <a href="/">FAQ</a>
            <a href="/">Investor Relations</a>
            <a href="/">Privacy</a>
            <a href="/">Speed Test</a>
          </div>
          
          <div className="links-column">
            <a href="/">Help Centre</a>
            <a href="/">Jobs</a>
            <a href="/">Cookie Preferences</a>
            <a href="/">Legal Notices</a>
          </div>
          
          <div className="links-column">
            <a href="/">Account</a>
            <a href="/">Ways to Watch</a>
            <a href="/">Corporate Information</a>
            <a href="/">Only on Netflix</a>
          </div>
          
          <div className="links-column">
            <a href="/">Media Centre</a>
            <a href="/">Terms of Use</a>
            <a href="/">Contact Us</a>
          </div>
        </div>
        
        <div className="footer-language">
          <button className="lang-btn">
            <i className="fas fa-globe"></i> English
          </button>
        </div>
        
        <p className="footer-country">Netflix India</p>
      </div>
    </footer>
  );
}

export default Footer;