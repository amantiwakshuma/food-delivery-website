import React, { useContext, useState } from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";
import { 
  Search, 
  ShoppingBag, 
  Sun, 
  Moon, 
  User, 
  PackageCheck, 
  LogOut, 
  LayoutDashboard, 
  Menu as MenuIcon, 
  X,
  XCircle
} from "lucide-react";

const Navbar = ({ setShowLogin }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const { 
    getTotalCartCount, 
    token, 
    setToken, 
    theme, 
    toggleTheme, 
    searchQuery, 
    setSearchQuery 
  } = useContext(StoreContext);

  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/");
  };

  const cartCount = getTotalCartCount ? getTotalCartCount() : 0;

  return (
    <header className="navbar-container">
      <nav className="navbar">
        {/* Brand Logo */}
        <Link to="/" className="navbar-logo-link" onClick={() => setMobileMenuOpen(false)}>
          <img src={assets.logo} alt="FoodDel Logo" className="navbar-logo" />
        </Link>

        {/* Desktop Nav Links */}
        <ul className="navbar-menu">
          <li>
            <Link
              to="/"
              className={location.pathname === "/" && !location.hash ? "active" : ""}
            >
              Home
            </Link>
          </li>
          <li>
            <a
              href="/#explore-menu"
              className={location.hash === "#explore-menu" ? "active" : ""}
            >
              Menu
            </a>
          </li>
          <li>
            <a
              href="/#app-download"
              className={location.hash === "#app-download" ? "active" : ""}
            >
              Mobile App
            </a>
          </li>
          <li>
            <a
              href="/#footer"
              className={location.hash === "#footer" ? "active" : ""}
            >
              Contact
            </a>
          </li>
          <li>
            <Link
              to="/admin"
              className={`admin-nav-link ${location.pathname.startsWith("/admin") ? "active" : ""}`}
            >
              <LayoutDashboard size={15} />
              <span>Admin Portal</span>
            </Link>
          </li>
        </ul>

        {/* Right Actions */}
        <div className="navbar-right">
          {/* Search Toggle / Input */}
          <div className={`nav-search-wrapper ${isSearchOpen ? "open" : ""}`}>
            <input
              type="text"
              placeholder="Search pizza, salad, cake..."
              value={searchQuery || ""}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="nav-search-input"
            />
            {searchQuery && (
              <button 
                className="search-clear-btn" 
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
              >
                <XCircle size={15} />
              </button>
            )}
            <button
              className="nav-icon-btn search-toggle-btn"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label="Toggle search"
              title="Search dishes"
            >
              <Search size={19} />
            </button>
          </div>

          {/* Theme Switcher */}
          <button
            className="nav-icon-btn theme-toggle-btn"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? (
              <Sun size={20} className="theme-sun-icon" />
            ) : (
              <Moon size={20} className="theme-moon-icon" />
            )}
          </button>

          {/* Cart Icon & Badge */}
          <Link to="/cart" className="nav-cart-btn" aria-label="Shopping Cart" title="View Cart">
            <ShoppingBag size={21} />
            {cartCount > 0 && (
              <span className="cart-badge animate-fade-in">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>

          {/* Auth Button or User Dropdown */}
          {!token ? (
            <button 
              className="nav-signin-btn" 
              onClick={() => setShowLogin(true)}
            >
              Sign In
            </button>
          ) : (
            <div className="navbar-profile">
              <button className="profile-trigger-btn" aria-label="User account">
                <div className="avatar-circle">
                  <User size={18} />
                </div>
              </button>

              <div className="nav-profile-dropdown">
                <div className="dropdown-user-header">
                  <span className="user-label">My Account</span>
                </div>
                <div className="dropdown-divider"></div>
                <button onClick={() => navigate("/myorders")} className="dropdown-item">
                  <PackageCheck size={16} className="dropdown-icon" />
                  <span>My Orders</span>
                </button>
                <button onClick={() => navigate("/admin")} className="dropdown-item">
                  <LayoutDashboard size={16} className="dropdown-icon" />
                  <span>Admin Dashboard</span>
                </button>
                <div className="dropdown-divider"></div>
                <button onClick={logout} className="dropdown-item text-danger">
                  <LogOut size={16} className="dropdown-icon" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          )}

          {/* Mobile Hamburger Button */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile navigation"
          >
            {mobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer animate-fade-in">
          <div className="mobile-search-bar">
            <Search size={18} className="mobile-search-icon" />
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery || ""}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <ul className="mobile-nav-links">
            <li>
              <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <a href="/#explore-menu" onClick={() => setMobileMenuOpen(false)}>
                Menu Categories
              </a>
            </li>
            <li>
              <a href="/#app-download" onClick={() => setMobileMenuOpen(false)}>
                Mobile App
              </a>
            </li>
            <li>
              <a href="/#footer" onClick={() => setMobileMenuOpen(false)}>
                Contact Us
              </a>
            </li>
            <li>
              <Link to="/admin" onClick={() => setMobileMenuOpen(false)} className="mobile-admin-link">
                <LayoutDashboard size={16} />
                <span>Admin Portal</span>
              </Link>
            </li>
            {token && (
              <li>
                <Link to="/myorders" onClick={() => setMobileMenuOpen(false)}>
                  <PackageCheck size={16} />
                  <span>Track My Orders</span>
                </Link>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
