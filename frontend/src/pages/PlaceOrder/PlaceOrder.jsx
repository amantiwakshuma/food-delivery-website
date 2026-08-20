import React, { useContext, useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './PlaceOrder.css';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { MapPin, User, Mail, Phone, CreditCard, ShieldCheck, ArrowRight, ArrowLeft, Loader2, CheckCircle2 } from 'lucide-react';
import { toast } from 'react-toastify';

const PlaceOrder = () => {
  const { getTotalCartAmount, token, food_list, cartItems, url } = useContext(StoreContext);
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const subtotal = getTotalCartAmount();
  const isFreeDelivery = subtotal >= 30;
  const deliveryFee = subtotal === 0 ? 0 : isFreeDelivery ? 0 : 2;
  const totalAmount = subtotal + deliveryFee;

  const placeOrder = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    let orderItems = [];
    food_list.forEach((item) => {
      if (cartItems[item._id] > 0) {
        let itemInfo = { ...item };
        itemInfo["quantity"] = cartItems[item._id];
        orderItems.push(itemInfo);
      }
    });

    let orderData = {
      address: data,
      items: orderItems,
      amount: totalAmount,
    };

    try {
      let response = await axios.post(`${url}/api/order/place`, orderData, {
        headers: { token },
      });
      if (response.data.success) {
        const { session_url, message } = response.data;
        if (message) {
          toast.info(message);
        }
        // Redirect to Stripe checkout URL or verification URL
        try {
          if (window.top && window.top !== window && session_url.startsWith('http')) {
            window.top.location.href = session_url;
          } else {
            window.location.href = session_url;
          }
        } catch {
          window.location.href = session_url;
        }
      } else {
        toast.error(response.data.message || "Failed to process order. Please check your Stripe key or input.");
      }
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.message || "Failed to connect to checkout gateway. Please check your Stripe configuration.";
      toast.error(errMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (!token) {
      toast.info("Please sign in to proceed with your order");
      navigate('/cart');
    } else if (getTotalCartAmount() === 0) {
      navigate('/cart');
    }
  }, [token, navigate]);

  const activeItems = food_list.filter((item) => cartItems[item._id] > 0);

  return (
    <div className="place-order-page-wrapper animate-fade-in">
      {/* Checkout Step Header */}
      <div className="checkout-steps-bar">
        <div className="step-item completed">
          <span className="step-num"><CheckCircle2 size={14} /></span>
          <span className="step-title">Shopping Cart</span>
        </div>
        <div className="step-line active"></div>
        <div className="step-item active">
          <span className="step-num">2</span>
          <span className="step-title">Delivery Details</span>
        </div>
        <div className="step-line"></div>
        <div className="step-item">
          <span className="step-num">3</span>
          <span className="step-title">Payment & Confirmation</span>
        </div>
      </div>

      <form onSubmit={placeOrder} className="place-order-layout">
        {/* Left: Address Form */}
        <div className="place-order-left-card">
          <div className="card-header-row">
            <div className="icon-badge">
              <MapPin size={18} />
            </div>
            <div>
              <h2 className="card-title">Delivery Address</h2>
              <p className="card-subtitle">Where should we deliver your hot & fresh order?</p>
            </div>
          </div>

          <div className="form-fields-grid">
            <div className="two-fields-row">
              <div className="input-group">
                <label>First Name</label>
                <div className="input-field-wrap">
                  <User size={16} className="field-icon" />
                  <input
                    required
                    name="firstName"
                    onChange={onChangeHandler}
                    value={data.firstName}
                    type="text"
                    placeholder="John"
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Last Name</label>
                <div className="input-field-wrap">
                  <User size={16} className="field-icon" />
                  <input
                    required
                    name="lastName"
                    onChange={onChangeHandler}
                    value={data.lastName}
                    type="text"
                    placeholder="Doe"
                  />
                </div>
              </div>
            </div>

            <div className="input-group">
              <label>Email Address</label>
              <div className="input-field-wrap">
                <Mail size={16} className="field-icon" />
                <input
                  required
                  name="email"
                  onChange={onChangeHandler}
                  value={data.email}
                  type="email"
                  placeholder="john.doe@example.com"
                />
              </div>
            </div>

            <div className="input-group">
              <label>Street Address</label>
              <div className="input-field-wrap">
                <MapPin size={16} className="field-icon" />
                <input
                  required
                  name="street"
                  onChange={onChangeHandler}
                  value={data.street}
                  type="text"
                  placeholder="123 Main Street, Apt 4B"
                />
              </div>
            </div>

            <div className="two-fields-row">
              <div className="input-group">
                <label>City</label>
                <input
                  required
                  name="city"
                  onChange={onChangeHandler}
                  value={data.city}
                  type="text"
                  placeholder="New York"
                />
              </div>
              <div className="input-group">
                <label>State / Province</label>
                <input
                  required
                  name="state"
                  onChange={onChangeHandler}
                  value={data.state}
                  type="text"
                  placeholder="NY"
                />
              </div>
            </div>

            <div className="two-fields-row">
              <div className="input-group">
                <label>Zip / Postal Code</label>
                <input
                  required
                  name="zipcode"
                  onChange={onChangeHandler}
                  value={data.zipcode}
                  type="text"
                  placeholder="10001"
                />
              </div>
              <div className="input-group">
                <label>Country</label>
                <input
                  required
                  name="country"
                  onChange={onChangeHandler}
                  value={data.country}
                  type="text"
                  placeholder="United States"
                />
              </div>
            </div>

            <div className="input-group">
              <label>Contact Phone</label>
              <div className="input-field-wrap">
                <Phone size={16} className="field-icon" />
                <input
                  required
                  name="phone"
                  onChange={onChangeHandler}
                  value={data.phone}
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Order Summary & Pay */}
        <div className="place-order-right-section">
          <div className="order-summary-box">
            <h3 className="summary-title">Order Overview</h3>

            {/* Compact list */}
            <div className="summary-items-scroll">
              {activeItems.map((item) => (
                <div key={item._id} className="summary-item-row">
                  <div className="summary-item-left">
                    <img
                      src={url ? `${url}/images/${item.image}` : `/images/${item.image}`}
                      alt={item.name}
                      className="summary-dish-thumb"
                      onError={(e) => { e.target.src = '/food_1.png'; }}
                    />
                    <div>
                      <span className="summary-dish-title">{item.name}</span>
                      <span className="summary-dish-count">Qty: {cartItems[item._id]}</span>
                    </div>
                  </div>
                  <strong className="summary-dish-price">
                    ${(item.price * cartItems[item._id]).toFixed(2)}
                  </strong>
                </div>
              ))}
            </div>

            <div className="summary-divider"></div>

            <div className="order-cost-breakdown">
              <div className="cost-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="cost-row">
                <span>Delivery Fee</span>
                <span>{isFreeDelivery ? <span className="free-tag">FREE</span> : `$${deliveryFee.toFixed(2)}`}</span>
              </div>
              <div className="summary-divider"></div>
              <div className="cost-row total-row">
                <span>Total Due</span>
                <span className="total-highlight">${totalAmount.toFixed(2)}</span>
              </div>
            </div>

            <div className="payment-security-notice">
              <CreditCard size={18} className="payment-icon" />
              <span>Payments securely handled via Stripe Checkout</span>
            </div>

            <button type="submit" className="proceed-payment-btn" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="spin-loader" />
                  <span>Connecting to Gateway...</span>
                </>
              ) : (
                <>
                  <span>Proceed to Payment</span>
                  <ArrowRight size={18} />
                </>
              )}
            </button>

            <Link to="/cart" className="back-cart-link">
              <ArrowLeft size={16} /> Back to Cart
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PlaceOrder;
