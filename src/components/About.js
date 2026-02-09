import React, { useState, useEffect } from 'react';
import api from '../services/api';

const About = () => {
  const [stats, setStats] = useState({
    customers: '10K+',
    products: '1500+',
    brands: '50+',
    satisfaction: '99%'
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const data = await api.getStats();
      setStats(data);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    { icon: '🚚', title: 'Free Shipping', description: 'On orders over $50' },
    { icon: '🔒', title: 'Secure Payment', description: '100% secure transactions' },
    { icon: '↩️', title: 'Easy Returns', description: '30-day return policy' },
    { icon: '💬', title: '24/7 Support', description: 'Always here to help' }
  ];

  const statsArray = [
    { value: stats.customers, label: 'Happy Customers' },
    { value: stats.products, label: 'Products' },
    { value: stats.brands, label: 'Brands' },
    { value: stats.satisfaction, label: 'Satisfaction Rate' }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <h2>Why Choose ShopHub?</h2>
            <p>We're committed to providing you with the best online shopping experience. Quality products, competitive prices, and exceptional customer service.</p>
            <div className="features">
              {features.map((feature, index) => (
                <div key={index} className="feature-item">
                  <div className="feature-icon">{feature.icon}</div>
                  <div>
                    <h4>{feature.title}</h4>
                    <p>{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="about-stats">
            {statsArray.map((stat, index) => (
              <div key={index} className="stat-card">
                <h3>{loading ? '...' : stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
