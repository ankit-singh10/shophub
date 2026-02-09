import React from 'react';
import Products from '../components/Products';

const ProductsPage = ({ addToCart, showNotification }) => {
  return (
    <div style={{ paddingTop: '80px' }}>
      <Products addToCart={addToCart} showNotification={showNotification} />
    </div>
  );
};

export default ProductsPage;
