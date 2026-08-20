import React, { useState, useEffect } from 'react';
import './Orders.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import { assets } from '../../assets/assets';
import {
  Package,
  Clock,
  Truck,
  CheckCircle2,
  Phone,
  MapPin,
  User,
  ShoppingBag,
  RefreshCw,
  Receipt,
} from 'lucide-react';

const Orders = ({ url }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');

  const fetchAllOrders = async (isManual = false) => {
    if (isManual) setRefreshing(true);
    try {
      const response = await axios.get(url + '/api/order/list');
      if (response.data && response.data.success) {
        setOrders(response.data.data.reverse());
        if (isManual) toast.success('Orders refreshed successfully');
      } else {
        toast.error('Failed to load orders');
      }
    } catch (err) {
      console.error('Error fetching admin orders:', err);
      if (isManual) toast.error('Error connecting to server');
    } finally {
      setLoading(false);
      if (isManual) setRefreshing(false);
    }
  };

  const statusHandler = async (event, orderId) => {
    const newStatus = event.target.value;
    try {
      const response = await axios.post(url + '/api/order/status', {
        orderId,
        status: newStatus,
      });
      if (response.data && response.data.success) {
        toast.success(`Order status changed to "${newStatus}"`);
        await fetchAllOrders();
      } else {
        toast.error('Failed to update status');
      }
    } catch (err) {
      console.error('Error updating order status:', err);
      toast.error('Error updating order status');
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  const filteredOrders = orders.filter((order) => {
    if (statusFilter === 'all') return true;
    const s = (order.status || '').toLowerCase();
    if (statusFilter === 'processing') return s.includes('process');
    if (statusFilter === 'transit') return s.includes('out');
    if (statusFilter === 'delivered') return s.includes('deliver');
    return true;
  });

  return (
    <div className="admin-orders-page animate-fade-in">
      <div className="orders-top-header">
        <div>
          <h2>Manage Customer Orders ({orders.length})</h2>
          <p>Track live incoming orders, customer details, and dispatch status.</p>
        </div>

        <button
          onClick={() => fetchAllOrders(true)}
          className={`admin-refresh-btn ${refreshing ? 'loading' : ''}`}
        >
          <RefreshCw size={16} className={refreshing ? 'spin-icon' : ''} />
          <span>{refreshing ? 'Refreshing...' : 'Refresh Orders'}</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="orders-filter-bar">
        <button
          className={`filter-pill ${statusFilter === 'all' ? 'active' : ''}`}
          onClick={() => setStatusFilter('all')}
        >
          All Orders ({orders.length})
        </button>
        <button
          className={`filter-pill ${statusFilter === 'processing' ? 'active' : ''}`}
          onClick={() => setStatusFilter('processing')}
        >
          Processing ({orders.filter((o) => (o.status || '').toLowerCase().includes('process')).length})
        </button>
        <button
          className={`filter-pill ${statusFilter === 'transit' ? 'active' : ''}`}
          onClick={() => setStatusFilter('transit')}
        >
          Out for Delivery ({orders.filter((o) => (o.status || '').toLowerCase().includes('out')).length})
        </button>
        <button
          className={`filter-pill ${statusFilter === 'delivered' ? 'active' : ''}`}
          onClick={() => setStatusFilter('delivered')}
        >
          Delivered ({orders.filter((o) => (o.status || '').toLowerCase().includes('deliver')).length})
        </button>
      </div>

      {loading ? (
        <div className="orders-loading-state">
          <div className="orders-spinner"></div>
          <p>Loading incoming orders...</p>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="orders-empty-state">
          <Package size={48} />
          <p>No orders found matching filter "{statusFilter}".</p>
        </div>
      ) : (
        <div className="admin-order-cards-list">
          {filteredOrders.map((order, index) => {
            const isDelivered = (order.status || '').toLowerCase().includes('deliver');
            const isTransit = (order.status || '').toLowerCase().includes('out');

            return (
              <div key={order._id || index} className="admin-order-card">
                <div className="order-main-info-row">
                  {/* Left Icon & Details */}
                  <div className="order-parcel-col">
                    <div className="admin-parcel-icon-box">
                      <Package size={24} />
                    </div>
                    <span className="order-num-tag">
                      #{order._id ? order._id.slice(-6).toUpperCase() : `00${index + 1}`}
                    </span>
                  </div>

                  {/* Middle: Items & Customer Address */}
                  <div className="order-details-col">
                    <div className="order-dishes-box">
                      <div className="dishes-label">
                        <Receipt size={14} /> <strong>Items Ordered ({order.items.length}):</strong>
                      </div>
                      <div className="order-items-pills">
                        {order.items.map((item, itIdx) => (
                          <span key={itIdx} className="admin-item-pill">
                            <strong>{item.quantity}x</strong> {item.name}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="order-customer-box">
                      <div className="customer-row">
                        <User size={14} />
                        <strong>
                          {order.address?.firstName} {order.address?.lastName}
                        </strong>
                      </div>
                      <div className="customer-row text-muted">
                        <MapPin size={14} />
                        <span>
                          {order.address?.street}, {order.address?.city}, {order.address?.state}{' '}
                          {order.address?.zip}, {order.address?.country}
                        </span>
                      </div>
                      <div className="customer-row text-muted">
                        <Phone size={14} />
                        <span>{order.address?.phone}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Total Price & Status Select */}
                  <div className="order-status-col">
                    <div className="order-amount-display">
                      <span className="amount-label">Order Total</span>
                      <span className="amount-val">${Number(order.amount || 0).toFixed(2)}</span>
                    </div>

                    <div className="status-selector-wrap">
                      <label className="status-label">Update Status:</label>
                      <select
                        onChange={(event) => statusHandler(event, order._id)}
                        value={order.status || 'Food Processing'}
                        className={`status-dropdown ${
                          isDelivered ? 'status-green' : isTransit ? 'status-blue' : 'status-orange'
                        }`}
                      >
                        <option value="Food Processing">Food Processing</option>
                        <option value="Out for delivery">Out for delivery</option>
                        <option value="Delivered">Delivered</option>
                      </select>
                    </div>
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

export default Orders;
