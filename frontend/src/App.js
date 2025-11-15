import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import OrderPreviewPage from './pages/OrderPreviewPage';
import OrderHistoryPage from './pages/OrderHistoryPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">Voice Food Order</Link>
            <ul className="nav-menu">
              <li className="nav-item">
                <Link to="/" className="nav-link">Home</Link>
              </li>
              <li className="nav-item">
                <Link to="/history" className="nav-link">Order History</Link>
              </li>
            </ul>
          </div>
        </nav>
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/order-preview" element={<OrderPreviewPage />} />
          <Route path="/history" element={<OrderHistoryPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
