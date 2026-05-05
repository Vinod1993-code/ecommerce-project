import React from 'react';
import ProductCard from '../components/ProductCard';
import products from '../data/products';

function Home({ addToCart }) {
  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to ShopEasy 🛍️</h1>
        <p>Find the best products at amazing prices!</p>
      </div>
      <div className="products-section">
        <h2>Our Products</h2>
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;