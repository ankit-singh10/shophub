import React, { useState } from 'react';
import api from '../services/api';

const Newsletter = ({ showNotification }) => {
  const [email, setEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setSubscribing(true);
      const response = await api.subscribeNewsletter(email);
      showNotification(response.message || 'Thank you for subscribing!');
      setEmail('');
    } catch (error) {
      showNotification('Failed to subscribe. Please try again.');
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <section className="newsletter">
      <div className="container">
        <div className="newsletter-content">
          <h2>Subscribe to Our Newsletter</h2>
          <p>Get the latest updates on new products and upcoming sales</p>
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
              disabled={subscribing}
            />
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={subscribing}
            >
              {subscribing ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
