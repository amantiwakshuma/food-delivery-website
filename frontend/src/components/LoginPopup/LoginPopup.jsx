import React, { useState, useContext } from 'react';
import './LoginPopup.css';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { X, Mail, Lock, User, Eye, EyeOff, Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';

const LoginPopup = ({ setShowLogin }) => {
  const { url, setToken } = useContext(StoreContext);
  const [currState, setCurrState] = useState("Login");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData(prev => ({ ...prev, [name]: value }));
    setErrorMessage("");
  };

  const onLogin = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    let newUrl = url;
    if (currState === "Login") {
      newUrl += "/api/user/login";
    } else {
      newUrl += "/api/user/register";
    }

    try {
      const response = await axios.post(newUrl, data);
      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        toast.success(currState === "Login" ? "Welcome back!" : "Account created successfully!");
        setShowLogin(false);
      } else {
        setErrorMessage(response.data.message || "Authentication failed. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setErrorMessage("Network error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="login-popup-overlay" onClick={() => setShowLogin(false)}>
      <div className="login-popup-card animate-fade-in" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="login-popup-header">
          <div className="header-title-wrap">
            <div className="popup-brand-badge">
              <span>FoodDel Auth</span>
            </div>
            <h2 className="popup-title">{currState === "Sign Up" ? "Create an Account" : "Welcome Back"}</h2>
            <p className="popup-subtitle">
              {currState === "Sign Up" ? "Sign up to track orders & earn loyalty points" : "Enter your credentials to access your account"}
            </p>
          </div>
          <button className="popup-close-btn" onClick={() => setShowLogin(false)} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        {/* State Toggle Tabs */}
        <div className="auth-tab-row">
          <button
            type="button"
            className={`auth-tab-btn ${currState === "Login" ? "active" : ""}`}
            onClick={() => { setCurrState("Login"); setErrorMessage(""); }}
          >
            Sign In
          </button>
          <button
            type="button"
            className={`auth-tab-btn ${currState === "Sign Up" ? "active" : ""}`}
            onClick={() => { setCurrState("Sign Up"); setErrorMessage(""); }}
          >
            Create Account
          </button>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="auth-error-banner animate-fade-in">
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form Inputs */}
        <form onSubmit={onLogin} className="login-form">
          {currState === "Sign Up" && (
            <div className="input-group">
              <label>Full Name</label>
              <div className="input-field-wrap">
                <User size={18} className="input-icon" />
                <input
                  name="name"
                  onChange={onChangeHandler}
                  value={data.name}
                  type="text"
                  placeholder="e.g. John Doe"
                  required
                />
              </div>
            </div>
          )}

          <div className="input-group">
            <label>Email Address</label>
            <div className="input-field-wrap">
              <Mail size={18} className="input-icon" />
              <input
                name="email"
                onChange={onChangeHandler}
                value={data.email}
                type="email"
                placeholder="name@example.com"
                required
              />
            </div>
          </div>

          <div className="input-group">
            <label>Password</label>
            <div className="input-field-wrap">
              <Lock size={18} className="input-icon" />
              <input
                name="password"
                onChange={onChangeHandler}
                value={data.password}
                type={showPassword ? "text" : "password"}
                placeholder="At least 8 characters"
                required
              />
              <button
                type="button"
                className="password-toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="terms-checkbox-wrap">
            <input type="checkbox" id="terms-check" required />
            <label htmlFor="terms-check">
              By proceeding, I agree to the <a href="#terms">Terms of Service</a> & <a href="#privacy">Privacy Policy</a>.
            </label>
          </div>

          <button type="submit" className="submit-auth-btn" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 size={18} className="spin-loader" />
                <span>Processing...</span>
              </>
            ) : (
              <span>{currState === "Sign Up" ? "Create Free Account" : "Sign In to Account"}</span>
            )}
          </button>
        </form>

        {/* Footer switch */}
        <div className="popup-footer">
          {currState === "Login" ? (
            <p>
              Don't have an account yet?{" "}
              <button type="button" onClick={() => setCurrState("Sign Up")} className="link-action-btn">
                Sign up free
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <button type="button" onClick={() => setCurrState("Login")} className="link-action-btn">
                Sign in
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPopup;
