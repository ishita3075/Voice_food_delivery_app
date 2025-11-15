import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import VoiceOrderControl from '../components/VoiceOrderControl';
import { menuAPI } from '../services/api';
import './HomePage.css';

const HomePage = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    loadMenu();
  }, []);

  const loadMenu = async () => {
    try {
      setLoading(true);
      const response = await menuAPI.getMenu();
      setMenuItems(response.data);
    } catch (err) {
      setError('Failed to load menu. Please try again.');
      console.error('Error loading menu:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOrderParsed = (parsedData) => {
    // Navigate to order preview page with parsed data
    navigate('/order-preview', { state: { parsedData } });
  };

  const handleVoiceError = (error) => {
    console.error('Voice order error:', error);
  };

  const groupedMenu = menuItems.reduce((acc, item) => {
    const category = item.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(item);
    return acc;
  }, {});

  return (
    <div className="container">
      <h1 className="page-title">Voice Food Order</h1>
      
      <VoiceOrderControl 
        onOrderParsed={handleOrderParsed}
        onError={handleVoiceError}
      />

      <div className="menu-section">
        <h2 className="section-title">Our Menu</h2>
        
        {loading && <div className="loading">Loading menu...</div>}
        
        {error && <div className="error-message">{error}</div>}
        
        {!loading && !error && (
          <div className="menu-categories">
            {Object.entries(groupedMenu).map(([category, items]) => (
              <div key={category} className="menu-category">
                <h3 className="category-title">{category}</h3>
                <div className="menu-items">
                  {items.map(item => (
                    <div key={item.id} className="menu-item">
                      <div className="item-info">
                        <h4 className="item-name">{item.name}</h4>
                        <p className="item-description">{item.description}</p>
                      </div>
                      <div className="item-price">${item.price.toFixed(2)}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
