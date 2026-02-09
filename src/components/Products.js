import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Products = ({ addToCart, showNotification }) => {
  const [filter, setFilter] = useState('all');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, [filter]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const filters = filter !== 'all' ? { category: filter } : {};
      const data = await api.getProducts(filters);
      setProducts(data);
    } catch (err) {
      setError(err.message);
      showNotification('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    return '⭐'.repeat(rating) + (rating < 5 ? '☆' : '');
  };

  if (loading) {
    return (
      <section id="products" className="products">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
          </div>
          <div style={{ textAlign: 'center', padding: '3rem' }}>
            <p>Loading products...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="products" className="products">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
          </div>
          <div style={{ textAlign: 'center', padding: '3rem', color: 'red' }}>
            <p>Error: {error}</p>
            <button onClick={fetchProducts} className="btn btn-primary">Retry</button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="products" className="products">
      <div className="container">
        <div className="section-header">
          <h2>Featured Products</h2>
          <div className="filter-tabs">
            <button 
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={`filter-btn ${filter === 'new' ? 'active' : ''}`}
              onClick={() => setFilter('new')}
            >
              New Arrivals
            </button>
            <button 
              className={`filter-btn ${filter === 'bestsellers' ? 'active' : ''}`}
              onClick={() => setFilter('bestsellers')}
            >
              Best Sellers
            </button>
            <button 
              className={`filter-btn ${filter === 'sale' ? 'active' : ''}`}
              onClick={() => setFilter('sale')}
            >
              On Sale
            </button>
          </div>
        </div>
        <div className="product-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <div className={`product-badge ${product.badgeType || ''}`}>
                {product.badge}
              </div>
              <div className="product-image">
                <div className="image-placeholder">{product.icon}</div>
                <button 
                  className="quick-view"
                  onClick={() => showNotification(`Quick view: ${product.name}`)}
                >
                  Quick View
                </button>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <div className="product-rating">
                  {renderStars(product.rating)} <span>({product.reviews})</span>
                </div>
                <div className="product-price">
                  <span className="price">${product.price}</span>
                  {product.originalPrice && (
                    <span className="original-price">${product.originalPrice}</span>
                  )}
                </div>
                <button 
                  className="btn-add-cart"
                  onClick={() => addToCart(product)}
                  disabled={product.stock === 0}
                >
                  {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
