import React from 'react';
import './AppDownload.css';
import { assets } from '../../assets/assets';
import { Smartphone, CheckCircle, Navigation, BellRing } from 'lucide-react';

const AppDownload = () => {
  return (
    <section className="app-download-section" id="app-download">
      <div className="app-download-card">
        <div className="download-left-col">
          <div className="section-badge">
            <Smartphone size={14} />
            <span>Mobile Experience</span>
          </div>

          <h2 className="download-heading">
            For Faster Ordering & Real-Time Tracking, Get the <span className="highlight-text">FoodDel App</span>
          </h2>

          <p className="download-desc">
            Download our iOS and Android app for seamless checkout, live GPS delivery tracking, and exclusive discounts up to 30% off!
          </p>

          <div className="app-features-grid">
            <div className="feature-item">
              <Navigation size={18} className="feature-icon" />
              <span>Live Order Tracking</span>
            </div>
            <div className="feature-item">
              <BellRing size={18} className="feature-icon" />
              <span>Instant Hot Deals Alert</span>
            </div>
            <div className="feature-item">
              <span>Exclusive App Coupons</span>
            </div>
            <div className="feature-item">
              <CheckCircle size={18} className="feature-icon" />
              <span>1-Tap Reordering</span>
            </div>
          </div>

          <div className="app-download-platforms">
            <a href="#app-download" className="store-badge-link" aria-label="Download on Google Play">
              <img src={assets.play_store} alt="Play Store" />
            </a>
            <a href="#app-download" className="store-badge-link" aria-label="Download on App Store">
              <img src={assets.app_store} alt="App Store" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownload;
