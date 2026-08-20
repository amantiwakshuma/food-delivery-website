import React, { useContext, useState } from "react";
import "./Cart.css";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate, Link } from "react-router-dom";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Tag, Check, ArrowLeft, ShieldCheck } from "lucide-react";
import { toast } from "react-toastify";

const Cart = () => {
  const { cartItems, food_list, addToCart, removeFromCart, getTotalCartAmount, url } = useContext(StoreContext);
  const navigate = useNavigate();

  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [appliedCode, setAppliedCode] = useState("");

  const subtotal = getTotalCartAmount();
  const isFreeDelivery = subtotal >= 30;
  const deliveryFee = subtotal === 0 ? 0 : isFreeDelivery ? 0 : 2;
  const discountAmount = (subtotal * discountPercent) / 100;
  const grandTotal = Math.max(0, subtotal - discountAmount + deliveryFee);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const clean = promoCode.trim().toUpperCase();
    if (clean === "TASTY20" || clean === "WELCOME20") {
      setDiscountPercent(20);
      setAppliedCode(clean);
      toast.success(`Coupon ${clean} applied! 20% OFF`);
      setPromoCode("");
    } else if (clean === "FOOD10") {
      setDiscountPercent(10);
      setAppliedCode(clean);
      toast.success(`Coupon ${clean} applied! 10% OFF`);
      setPromoCode("");
    } else {
      toast.error("Invalid coupon code. Try 'TASTY20'");
    }
  };

  const activeItems = food_list.filter((item) => cartItems[item._id] > 0);

  if (activeItems.length === 0) {
    return (
      <div className="empty-cart-view animate-fade-in">
        <div className="empty-cart-card">
          <div className="empty-icon-wrap">
            <ShoppingBag size={52} />
          </div>
          <h2>Your Cart is Currently Empty</h2>
          <p>Looks like you haven't added any appetizing dishes yet.</p>
          <Link to="/" className="browse-menu-btn">
            <ArrowLeft size={18} />
            <span>Explore Delicious Menu</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page-wrapper animate-fade-in">
      {/* Checkout Step Header */}
      <div className="checkout-steps-bar">
        <div className="step-item active">
          <span className="step-num">1</span>
          <span className="step-title">Shopping Cart</span>
        </div>
        <div className="step-line"></div>
        <div className="step-item">
          <span className="step-num">2</span>
          <span className="step-title">Delivery Details</span>
        </div>
        <div className="step-line"></div>
        <div className="step-item">
          <span className="step-num">3</span>
          <span className="step-title">Payment & Confirmation</span>
        </div>
      </div>

      <div className="cart-content-layout">
        {/* Left: Items List */}
        <div className="cart-items-section">
          <div className="section-header-row">
            <h2>Items in Your Cart ({activeItems.length})</h2>
            <Link to="/" className="continue-shopping-link">
              <ArrowLeft size={16} /> Continue Shopping
            </Link>
          </div>

          <div className="cart-items-table">
            <div className="table-header">
              <span>Dish</span>
              <span>Unit Price</span>
              <span>Quantity</span>
              <span>Subtotal</span>
              <span></span>
            </div>

            <div className="table-body">
              {activeItems.map((item) => {
                const count = cartItems[item._id];
                const itemTotal = item.price * count;
                return (
                  <div key={item._id} className="cart-row-item">
                    <div className="item-dish-cell">
                      <img
                        src={url ? `${url}/images/${item.image}` : `/images/${item.image}`}
                        alt={item.name}
                        className="dish-thumb"
                        onError={(e) => { e.target.src = '/food_1.png'; }}
                      />
                      <div className="dish-details">
                        <h4 className="dish-name">{item.name}</h4>
                        {item.category && <span className="dish-cat">{item.category}</span>}
                      </div>
                    </div>

                    <div className="item-price-cell">
                      <span>${Number(item.price).toFixed(2)}</span>
                    </div>

                    <div className="item-qty-cell">
                      <div className="qty-control-pill">
                        <button
                          onClick={() => removeFromCart(item._id)}
                          className="qty-btn"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} strokeWidth={3} />
                        </button>
                        <span className="qty-number">{count}</span>
                        <button
                          onClick={() => addToCart(item._id)}
                          className="qty-btn"
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} strokeWidth={3} />
                        </button>
                      </div>
                    </div>

                    <div className="item-total-cell">
                      <strong>${itemTotal.toFixed(2)}</strong>
                    </div>

                    <div className="item-remove-cell">
                      <button
                        onClick={() => {
                          // Remove all instances of item
                          for (let i = 0; i < count; i++) {
                            removeFromCart(item._id);
                          }
                        }}
                        className="remove-trash-btn"
                        title="Remove dish"
                        aria-label="Remove dish"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Free Delivery Bar */}
          <div className="free-delivery-progress-card">
            {isFreeDelivery ? (
              <div className="free-del-msg success">
                <Check size={18} />
                <span>You unlocked <strong>FREE Delivery</strong> on this order!</span>
              </div>
            ) : (
              <div className="free-del-msg">
                <span>Add <strong>${(30 - subtotal).toFixed(2)}</strong> more to unlock <strong>FREE Delivery</strong>!</span>
              </div>
            )}
            <div className="delivery-progress-track">
              <div
                className="delivery-progress-fill"
                style={{ width: `${Math.min(100, (subtotal / 30) * 100)}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Right: Summary & Promo */}
        <div className="cart-summary-section">
          <div className="cart-summary-card">
            <h3 className="summary-title">Order Summary</h3>

            {/* Promo code form */}
            <form onSubmit={handleApplyPromo} className="promo-input-group">
              <div className="promo-field-wrap">
                <Tag size={16} className="promo-icon" />
                <input
                  type="text"
                  placeholder="Promo code (e.g. TASTY20)"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
              </div>
              <button type="submit" className="apply-promo-btn">Apply</button>
            </form>

            {appliedCode && (
              <div className="applied-code-chip animate-fade-in">
                <span>Coupon: <strong>{appliedCode}</strong> (-{discountPercent}%)</span>
                <button
                  type="button"
                  onClick={() => { setDiscountPercent(0); setAppliedCode(""); }}
                >
                  ✕
                </button>
              </div>
            )}

            <div className="summary-rows">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              {discountPercent > 0 && (
                <div className="summary-row discount-row">
                  <span>Discount ({discountPercent}%)</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div className="summary-row">
                <span>Estimated Delivery</span>
                <span>{isFreeDelivery ? <span className="free-tag">FREE</span> : `$${deliveryFee.toFixed(2)}`}</span>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-row grand-total-row">
                <span>Estimated Total</span>
                <span className="grand-total-val">${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/order')}
              className="proceed-checkout-btn"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>

            <div className="security-guarantee">
              <ShieldCheck size={16} />
              <span>Safe & Secure 256-Bit SSL Checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
