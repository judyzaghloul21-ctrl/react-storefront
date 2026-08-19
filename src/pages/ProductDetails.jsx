import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchProductById } from '../services/api';
import { useCart } from '../context/CartContext';

export const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');

  const { data: product, isLoading, isError } = useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProductById(id)
  });

  const handleDecrease = () => setQuantity(prev => Math.max(1, prev - 1));
  const handleIncrease = () => setQuantity(prev => prev + 1);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  if (isLoading) {
    return (
      <div className="container py-8 mt-8">
        <div style={{ height: '400px', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius)', animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}></div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="container py-8 mt-8">
        <p className="text-muted">Product not found.</p>
        <Link to="/products" className="btn btn-outline" style={{ marginTop: '16px' }}>Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="container py-8 mt-8">
      <Link to="/products" className="text-muted text-sm font-medium" style={{ display: 'inline-block', marginBottom: '24px' }}>
        &larr; Back to Products
      </Link>
      
      <div className="grid product-details-grid">
        <div>
          <div className="gallery-main">
            <img src={product.image} alt={product.title} style={{ maxHeight: '80%', maxWidth: '80%', objectFit: 'contain' }} />
          </div>
        </div>
        
        <div>
          <span className="product-category" style={{ fontSize: '0.875rem' }}>{product.category}</span>
          <h1 style={{ marginBottom: '16px', fontSize: '2.25rem' }}>{product.title}</h1>
          <div className="product-rating" style={{ fontSize: '1rem', marginBottom: '24px' }}>
            ★ {product.rating?.rate} ({product.rating?.count} reviews)
          </div>
          <div className="product-price" style={{ fontSize: '2rem', marginBottom: '32px' }}>
            ${product.price.toFixed(2)}
          </div>
          
          <div style={{ marginBottom: '32px' }}>
            <p style={{ fontWeight: 500, marginBottom: '12px' }}>Quantity</p>
            <div className="quantity-selector">
              <button className="qty-btn" onClick={handleDecrease}>-</button>
              <input type="number" className="qty-input" value={quantity} readOnly />
              <button className="qty-btn" onClick={handleIncrease}>+</button>
            </div>
          </div>
          
          <div className="flex gap-2" style={{ marginBottom: '48px' }}>
            <button className="btn" style={{ flex: 1, padding: '16px' }} onClick={handleAddToCart}>Add to Cart</button>
            <button className="icon-btn" style={{ width: '56px', height: '56px', borderRadius: 'var(--radius)' }}>♡</button>
          </div>
          
          <div>
            <div className="tabs-header">
              <button className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`} onClick={() => setActiveTab('description')}>Description</button>
              <button className={`tab-btn ${activeTab === 'shipping' ? 'active' : ''}`} onClick={() => setActiveTab('shipping')}>Shipping</button>
            </div>
            
            <div className={`tab-pane ${activeTab === 'description' ? 'active' : ''}`}>
              <p>{product.description}</p>
            </div>
            <div className={`tab-pane ${activeTab === 'shipping' ? 'active' : ''}`}>
              <p>Free standard shipping on all orders. Express shipping available at checkout.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
