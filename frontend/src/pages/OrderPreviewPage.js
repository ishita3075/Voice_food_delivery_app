import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { orderAPI } from '../services/api';
import './OrderPreviewPage.css';

const OrderPreviewPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const parsedData = location.state?.parsedData;

  const [items, setItems] = useState(parsedData?.items || []);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!parsedData) {
    return (
      <div className="container">
        <div className="error-message">
          No order data found. Please start a voice order from the home page.
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          Go to Home
        </button>
      </div>
    );
  }

  const handleQuantityChange = (index, newQuantity) => {
    const quantity = parseInt(newQuantity) || 1;
    if (quantity < 1) return;

    const updatedItems = [...items];
    updatedItems[index].quantity = quantity;
    setItems(updatedItems);
  };

  const handleNotesChange = (index, newNotes) => {
    const updatedItems = [...items];
    updatedItems[index].notes = newNotes;
    setItems(updatedItems);
  };

  const handleRemoveItem = (index) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
  };

  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  };

  const handleConfirmOrder = async () => {
    if (items.length === 0) {
      setError('Please add at least one item to your order.');
      return;
    }

    try {
      setSubmitting(true);
      setError('');

      const orderData = {
        items: items.map(item => ({
          menuItemId: item.menuItemId,
          quantity: item.quantity,
          notes: item.notes || null
        })),
        totalAmount: calculateTotal()
      };

      await orderAPI.createOrder(orderData);
      
      // Navigate to order history after successful order
      navigate('/history', { state: { orderSuccess: true } });
    } catch (err) {
      setError('Failed to place order. Please try again.');
      console.error('Error placing order:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <h1 className="page-title">Order Preview</h1>

      {error && <div className="error-message">{error}</div>}

      <div className="order-preview-card">
        <div className="order-items">
          <h2 className="section-title">Your Order</h2>
          
          {items.length === 0 ? (
            <p className="empty-message">No items in your order.</p>
          ) : (
            <table className="order-table">
              <thead>
                <tr>
                  <th>Item</th>
                  <th>Quantity</th>
                  <th>Price</th>
                  <th>Notes</th>
                  <th>Subtotal</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr key={index}>
                    <td className="item-name-cell">{item.name}</td>
                    <td>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => handleQuantityChange(index, e.target.value)}
                        className="quantity-input"
                      />
                    </td>
                    <td>${item.price.toFixed(2)}</td>
                    <td>
                      <input
                        type="text"
                        value={item.notes || ''}
                        onChange={(e) => handleNotesChange(index, e.target.value)}
                        placeholder="Add notes..."
                        className="notes-input"
                      />
                    </td>
                    <td className="subtotal-cell">
                      ${(item.price * item.quantity).toFixed(2)}
                    </td>
                    <td>
                      <button
                        className="btn-remove"
                        onClick={() => handleRemoveItem(index)}
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="order-summary">
          <div className="total-row">
            <span className="total-label">Total Amount:</span>
            <span className="total-amount">${calculateTotal().toFixed(2)}</span>
          </div>
        </div>

        <div className="action-buttons">
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/')}
          >
            Cancel
          </button>
          <button
            className="btn btn-success"
            onClick={handleConfirmOrder}
            disabled={submitting || items.length === 0}
          >
            {submitting ? 'Placing Order...' : 'Confirm Order'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderPreviewPage;
