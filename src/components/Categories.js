import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const data = await api.getCategories();
      setCategories(data);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section id="categories" className="categories">
        <div className="container">
          <div className="section-header">
            <h2>Shop by Category</h2>
            <p>Loading categories...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="categories" className="categories">
      <div className="container">
        <div className="section-header">
          <h2>Shop by Category</h2>
          <p>Browse our wide selection of products</p>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <div key={category.id} className="category-card">
              <div className="category-icon">{category.icon}</div>
              <h3>{category.name}</h3>
              <p>{category.items} Items</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
