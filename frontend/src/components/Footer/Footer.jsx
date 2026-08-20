import React, { useState } from 'react';
import './Footer.css';
import { assets } from '../../assets/assets';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Send, Heart, ShieldCheck, Check } from 'lucide-react';

const Footer = () => {
  const [subscribed, setSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailInput) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmailInput('');
    }
  };

  return (
    <footer className="footer-wrapper" id="footer">
      <div className="footer-container">
        {/* Top Newsletter Bar */}
        <div className="footer-newsletter-card">
          <div className="newsletter-text">
            <h3 className="newsletter-title">Subscribe to Secret Deals & Discounts</h3>
            <p className="newsletter-desc">Get weekly chef specials and $10 off your first order.</p>
          </div>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <div className="newsletter-input-wrap">
              <Mail size={18} className="newsletter-icon" />
              <input
                type="email"
                placeholder="Enter your email address"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
              />
            </div>
            <button type="submit" className="newsletter-btn">
              {subscribed ? (
                <>
                  <Check size={16} /> Subscribed!
                </>
              ) : (
                <>
                  <Send size={16} /> Subscribe
                </>
              )}
            </button>
          </form>
        </div>

        {/* Main Footer Links */}
        <div className="footer-main-grid">
          {/* Col 1: Brand Info */}
          <div className="footer-col brand-col">
            <Link to="/" className="footer-logo-link">
              <img src={assets.logo} alt="FoodDel Logo" className="footer-logo" />
            </Link>
            <p className="footer-about-text">
              Delivering happiness, gourmet cuisine, and healthy organic meals straight from top kitchens to your home in 30 minutes.
            </p>
            <div className="footer-social-icons">
              <a href="#facebook" className="social-icon-btn" aria-label="Facebook">
                <img src={assets.facebook_icon} alt="Facebook" />
              </a>
              <a href="#twitter" className="social-icon-btn" aria-label="Twitter">
                <img src={assets.twitter_icon} alt="Twitter" />
              </a>
              <a href="#linkedin" className="social-icon-btn" aria-label="LinkedIn">
                <img src={assets.linkedin_icon} alt="LinkedIn" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-nav-list">
              <li><Link to="/">Home</Link></li>
              <li><a href="/#explore-menu">Menu Categories</a></li>
              <li><Link to="/cart">Cart & Checkout</Link></li>
              <li><Link to="/myorders">Order History</Link></li>
              <li><Link to="/admin">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div className="footer-col">
            <h4 className="footer-col-title">Company</h4>
            <ul className="footer-nav-list">
              <li><a href="#about">About Our Chefs</a></li>
              <li><a href="#delivery">Fast Delivery Zones</a></li>
              <li><a href="#privacy">Privacy & Terms</a></li>
              <li><a href="#safety">Hygiene & Safety</a></li>
            </ul>
          </div>

          {/* Col 4: Contact & Support */}
          <div className="footer-col contact-col">
            <h4 className="footer-col-title">Get In Touch</h4>
            <ul className="footer-contact-list">
              <li>
                <Phone size={16} className="contact-icon" />
                <span>+1 (800) 555-FOOD</span>
              </li>
              <li>
                <Mail size={16} className="contact-icon" />
                <span>support@fooddel.com</span>
              </li>
              <li>
                <MapPin size={16} className="contact-icon" />
                <span>742 Evergreen Terrace, Food City</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom-divider"></div>

        {/* Bottom Bar */}
        <div className="footer-bottom-row">
          <p className="copyright-text">
            © {new Date().getFullYear()} FoodDel Inc. Crafted with <Heart size={13} fill="#ef4444" color="#ef4444" style={{ display: 'inline', verticalAlign: 'middle' }} /> for food lovers everywhere.
          </p>
          <div className="footer-trust-chips">
            <span className="trust-chip"><ShieldCheck size={14} /> 256-Bit SSL Encrypted</span>
            <span className="trust-chip">⚡ 100% Satisfaction Guarantee</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
