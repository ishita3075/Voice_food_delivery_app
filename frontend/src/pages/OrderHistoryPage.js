import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { orderAPI } from '../services/api';
import './OrderHistoryPage.css';

const OrderHistoryPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const location = useLocation();

  useEffect(() => {
    if (location.state?.orderSuccess) {
      setSuccessMessage('Order placed successfully!');
      setTimeout(() => setSuccessMessage(''), 5000);
    }
    loadOrders();
  }, [location]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const response = await orderAPI.getAllOrders();
      setOrders(response.data);
    } catch (err) {
      setError('Failed to load order history. Please try again.');
      console.error('Error loading orders:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="container">
      <h1 className="page-title">Order History</h1>

      {successMessage && (
        <div className="success-message">{successMessage}</div>
      )}

      {error && <div className="error-message">{error}</div>}

      {loading && <div className="loading">Loading orders...</div>}

      {!loading && !error && orders.length === 0 && (
        <div className="empty-state">
          <p>No orders yet. Start ordering with your voice!</p>
        </div>
      )}

      {!loading && !error && orders.length > 0 && (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div className="order-info">
                  <span className="order-id">Order #{order.id}</span>
                  <span className="order-date">{formatDate(order.createdAt)}</span>
                </div>
                <div className="order-status">
                  <span className={`status-badge status-${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="order-items-list">
                {order.items.map(item => (
                  <div key={item.id} className="order-item-row">
                    <span className="item-quantity">{item.quantity}x</span>
                    <span className="item-name">{item.menuItem.name}</span>
                    {item.notes && (
                      <span className="item-notes">({item.notes})</span>
                    )}
                    <span className="item-price">${item.lineTotal.toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="order-total">
                <span className="total-label">Total:</span>
                <span className="total-amount">${order.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistoryPage;
