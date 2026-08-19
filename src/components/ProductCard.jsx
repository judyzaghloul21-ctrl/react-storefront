import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent navigating to product details when clicking the button
    addToCart(product);
  };

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`} className="product-img-wrapper" style={{ textDecoration: 'none' }}>
        <img src={product.image} alt={product.title} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
      </Link>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }} title={product.title}>
          {product.title}
        </h3>
        <div className="product-rating">
          ★ {product.rating?.rate} ({product.rating?.count})
        </div>
        <div className="product-price-row">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button className="btn btn-small" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
