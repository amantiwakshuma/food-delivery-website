import React from 'react';
import './Header.css';
import { ArrowRight, Clock, ShieldCheck, Flame } from 'lucide-react';

const Header = () => {
  return (
    <div className="header-banner animate-fade-in">
      <div className="header-overlay"></div>

      <div className="header-contents">
        <div className="header-tag">
          <Flame size={14} className="badge-flame" />
          <span>Hot & Fresh Cuisine • 30 Min Express Delivery</span>
        </div>

        <h1 className="header-title">
          Order Your <span className="highlight-text">Favorite Food</span> Delivered Straight to Your Door
        </h1>

        <p className="header-subtitle">
          Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingredients and culinary expertise. Elevate your dining experience, one delicious bite at a time.
        </p>

        <div className="header-actions">
          <a href="#explore-menu" className="primary-cta-btn">
            <span>Explore Full Menu</span>
            <ArrowRight size={18} />
          </a>

          <div className="trust-pill">
            <Clock size={16} className="badge-icon-clock" />
            <span>Average Delivery: 24 mins</span>
          </div>
        </div>
      </div>

      {/* Floating Badges */}
      <div className="floating-badge badge-top animate-float">
        {/*  */}
        <span>⭐️ 4.9 Rating (12k+ Foodies)</span>
      </div>

      <div className="floating-badge badge-bottom animate-float" style={{ animationDelay: '1.5s' }}>
        <ShieldCheck size={16} color="#10b981" />
        <span>100% Chef-Verified Fresh</span>
      </div>
    </div>
  );
};

export default Header;
