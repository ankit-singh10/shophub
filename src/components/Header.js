import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = ({ cartCount, onCartClick, onSearch, onUserClick }) => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <header className="header">
      <div className="top-bar">
        <div className="container">
          <p>🎉 Free Shipping on Orders Over $50 | Use Code: FREESHIP</p>
        </div>
      </div>
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">
            <Link to="/" className="logo">
              <h1>🛍️ ShopHub</h1>
            </Link>
            <ul className="nav-menu">
              <li><Link to="/" className={isActive('/')}>Home</Link></li>
              <li><Link to="/products" className={isActive('/products')}>Products</Link></li>
              <li><Link to="/categories" className={isActive('/categories')}>Categories</Link></li>
              <li><Link to="/deals" className={isActive('/deals')}>Deals</Link></li>
              <li><Link to="/about" className={isActive('/about')}>About</Link></li>
              <li><Link to="/contact" className={isActive('/contact')}>Contact</Link></li>
            </ul>
            <div className="nav-actions">
              <button className="search-btn" onClick={onSearch} aria-label="Search">🔍</button>
              <button className="user-btn" onClick={onUserClick} aria-label="Account">👤</button>
              <button className="cart-btn" onClick={onCartClick} aria-label="Cart">
                🛒
                {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
