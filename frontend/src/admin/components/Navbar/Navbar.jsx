import React from 'react';
import './Navbar.css';
import { assets } from '../../assets/assets';
import { Link } from 'react-router-dom';
import { Shield, ArrowLeft, Store } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="admin-navbar">
      <div className="admin-nav-left">
        <Link to="/" className="admin-brand-link">
          <img className="admin-logo" src={assets.logo} alt="FoodDel Logo" />
        </Link>
        <div className="admin-badge">
          <Shield size={14} />
          <span>Management Portal</span>
        </div>
      </div>

      <div className="admin-nav-right">
        <Link to="/" className="back-store-btn">
          <Store size={16} />
          <span>Back to Store</span>
        </Link>
        <div className="admin-profile-circle">
          <img src={assets.profile_image} alt="Admin profile" />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
