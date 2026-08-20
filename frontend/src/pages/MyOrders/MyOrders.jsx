import React, { useContext, useEffect, useState } from "react";
import "./MyOrders.css";
import { StoreContext } from "../../context/StoreContext";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import {
  Package,
  Clock,
  Truck,
  CheckCircle2,
  RefreshCw,
  ShoppingBag,
  ArrowRight,
  Receipt,
  Calendar,
  AlertCircle,
} from "lucide-react";
import { toast } from "react-toastify";

const MyOrders = () => {
  const { url, token } = useContext(StoreContext);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const navigate = useNavigate();

  const fetchOrders = async (isManualRefresh = false) => {
    if (isManualRefresh) setRefreshing(true);
    try {
      const response = await axios.post(
        url + "/api/order/userorders",
        {},
        { headers: { token } }
      );
      if (response.data && response.data.data) {
        setData(response.data.data.reverse());
      }
      if (isManualRefresh) {
        toast.success("Orders updated with latest status");
      }
    } catch (err) {
      console.error("Failed to fetch orders:", err);
      if (isManualRefresh) {
        toast.error("Failed to refresh orders");
      }
    } finally {
      setLoading(false);
      if (isManualRefresh) setRefreshing(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [token]);

  // Helper to determine status style and step
  const getStatusInfo = (status) => {
    const s = (status || "").toLowerCase();
    if (s.includes("deliver")) {
      return {
        label: "Delivered",
        icon: <CheckCircle2 size={16} />,
        className: "status-delivered",
        step: 3,
      };
    }
    if (s.includes("out") || s.includes("road") || s.includes("transit")) {
      return {
        label: "Out for Delivery",
        icon: <Truck size={16} />,
        className: "status-transit",
        step: 2,
      };
    }
    return {
      label: "Food Processing",
      icon: <Clock size={16} />,
      className: "status-processing",
      step: 1,
    };
  };

  // Filter orders
  const filteredOrders = data.filter((order) => {
    if (activeFilter === "all") return true;
    const status = (order.status || "").toLowerCase();
    if (activeFilter === "processing") return status.includes("process");
    if (activeFilter === "transit") return status.includes("out");
    if (activeFilter === "delivered") return status.includes("deliver");
    return true;
  });

  if (!token) {
    return (
      <div className="my-orders-empty-wrap animate-fade-in">
        <div className="orders-empty-card">
          <div className="empty-icon-box">
            <AlertCircle size={48} />
          </div>
          <h2>Authentication Required</h2>
          <p>Please sign in to view and track your past and active orders.</p>
          <button onClick={() => navigate("/")} className="primary-action-btn">
            <span>Return to Home</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="my-orders-page animate-fade-in">
      {/* Page Header */}
      <div className="orders-header-row">
        <div>
          <div className="orders-eyebrow">
             Real-Time Tracking
          </div>
          <h1 className="orders-main-title">My Orders</h1>
          <p className="orders-subtitle">
            View live preparation status, order history, and delivery details.
          </p>
        </div>

        <button
          onClick={() => fetchOrders(true)}
          className={`refresh-orders-btn ${refreshing ? "loading" : ""}`}
          title="Refresh orders status"
        >
          <RefreshCw size={16} className={refreshing ? "spin-icon" : ""} />
          <span>{refreshing ? "Updating..." : "Refresh Status"}</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="orders-filter-bar">
        <button
          className={`filter-pill ${activeFilter === "all" ? "active" : ""}`}
          onClick={() => setActiveFilter("all")}
        >
          All Orders ({data.length})
        </button>
        <button
          className={`filter-pill ${activeFilter === "processing" ? "active" : ""}`}
          onClick={() => setActiveFilter("processing")}
        >
          In Kitchen (
          {data.filter((o) => (o.status || "").toLowerCase().includes("process")).length}
          )
        </button>
        <button
          className={`filter-pill ${activeFilter === "transit" ? "active" : ""}`}
          onClick={() => setActiveFilter("transit")}
        >
          On the Way (
          {data.filter((o) => (o.status || "").toLowerCase().includes("out")).length}
          )
        </button>
        <button
          className={`filter-pill ${activeFilter === "delivered" ? "active" : ""}`}
          onClick={() => setActiveFilter("delivered")}
        >
          Delivered (
          {data.filter((o) => (o.status || "").toLowerCase().includes("deliver")).length}
          )
        </button>
      </div>

      {/* Orders List Container */}
      {loading ? (
        <div className="orders-loading-state">
          <div className="orders-spinner"></div>
          <p>Fetching your order history...</p>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="my-orders-empty-wrap">
          <div className="orders-empty-card">
            <div className="empty-icon-box">
              <ShoppingBag size={48} />
            </div>
            <h2>No Orders Found</h2>
            <p>
              {activeFilter === "all"
                ? "You haven't placed any orders yet. Explore our delicious menu to satisfy your cravings!"
                : `No orders currently match the "${activeFilter}" filter.`}
            </p>
            <Link to="/" className="primary-action-btn">
              <span>Explore Menu</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      ) : (
        <div className="orders-list-grid">
          {filteredOrders.map((order, index) => {
            const statusInfo = getStatusInfo(order.status);
            const totalItemsCount = order.items.reduce(
              (acc, it) => acc + (it.quantity || 1),
              0
            );

            return (
              <div key={order._id || index} className="order-card-card animate-fade-in">
                {/* Card Top Row */}
                <div className="order-card-header">
                  <div className="order-id-group">
                    <div className="order-parcel-avatar">
                      <Package size={22} />
                    </div>
                    <div>
                      <div className="order-id-label">
                        Order #{order._id ? order._id.slice(-6).toUpperCase() : `00${index + 1}`}
                      </div>
                      <div className="order-date-text">
                        <Calendar size={13} />
                        <span>
                          {order.date
                            ? new Date(order.date).toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                            : "Recent Order"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className={`order-status-badge ${statusInfo.className}`}>
                    {statusInfo.icon}
                    <span>{order.status || "Food Processing"}</span>
                  </div>
                </div>

                {/* Progress Visual Tracker */}
                <div className="order-timeline-tracker">
                  <div className={`timeline-step ${statusInfo.step >= 1 ? "completed" : ""}`}>
                    <div className="step-bullet">1</div>
                    <span className="step-name">Confirmed</span>
                  </div>
                  <div className={`timeline-connector ${statusInfo.step >= 2 ? "active" : ""}`}></div>
                  <div className={`timeline-step ${statusInfo.step >= 2 ? "completed" : statusInfo.step === 1 ? "current" : ""}`}>
                    <div className="step-bullet">2</div>
                    <span className="step-name">Cooking</span>
                  </div>
                  <div className={`timeline-connector ${statusInfo.step >= 3 ? "active" : ""}`}></div>
                  <div className={`timeline-step ${statusInfo.step >= 3 ? "completed" : statusInfo.step === 2 ? "current" : ""}`}>
                    <div className="step-bullet">3</div>
                    <span className="step-name">Out for Delivery</span>
                  </div>
                  <div className={`timeline-connector ${statusInfo.step >= 3 ? "active" : ""}`}></div>
                  <div className={`timeline-step ${statusInfo.step === 3 ? "completed" : ""}`}>
                    <div className="step-bullet">4</div>
                    <span className="step-name">Delivered</span>
                  </div>
                </div>

                {/* Items Summary */}
                <div className="order-items-preview">
                  <div className="items-header-bar">
                    <Receipt size={14} />
                    <span>Dishes Ordered ({totalItemsCount} total items):</span>
                  </div>
                  <div className="items-tags-wrap">
                    {order.items.map((item, itIdx) => (
                      <span key={itIdx} className="order-item-chip">
                        <strong className="item-qty-badge">{item.quantity}x</strong>
                        <span className="item-name-str">{item.name}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Summary & Actions */}
                <div className="order-card-footer">
                  <div className="order-total-price-box">
                    <span className="total-label">Total Amount</span>
                    <strong className="total-value">
                      ${Number(order.amount || 0).toFixed(2)}
                    </strong>
                  </div>

                  <div className="order-actions-group">
                    <button
                      onClick={() => fetchOrders(true)}
                      className="track-live-btn"
                    >
                      <RefreshCw size={14} />
                      <span>Live Track</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
