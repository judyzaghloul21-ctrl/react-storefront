import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from '../services/api';
import { ProductCard } from '../components/ProductCard';
import { SkeletonProductCard } from '../components/Skeleton';

export const Home = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const { data: products, isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });

  const featuredProducts = products?.slice(0, 4) || [];

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <>
      <div className="hero">
        <div className="container flex-between gap-6">
          <div className="hero-content">
            <p className="hero-subtitle">New Season Arrivals</p>
            <h1 className="hero-title">Everything you need, in one clean store.</h1>
            <p className="hero-desc">Curated products, fast checkout, and a shopping experience that gets out of your way.</p>
            <Link to="/products" className="btn">Shop Now</Link>
          </div>
          <div className="hero-image" style={{ flex: 1 }}>
            🛍️
          </div>
        </div>
      </div>

      <div className="container py-8 mt-8">
        <div className="flex-between">
          <h2>Featured Products</h2>
          <Link to="/products" className="text-primary text-sm font-medium">View all products -&gt;</Link>
        </div>
        
        <div className="grid products-grid">
          {isLoading && Array.from({ length: 4 }).map((_, i) => <SkeletonProductCard key={i} />)}
          {isError && <p className="text-muted col-span-full">Failed to load featured products.</p>}
          {!isLoading && !isError && featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div className="newsletter mt-8">
        <div className="container flex-between gap-4" style={{ flexWrap: 'wrap' }}>
          <div>
            <h2>Get 10% off your first order</h2>
            <p>Sign up for restock alerts and new arrivals.</p>
          </div>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              className="newsletter-input" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
            <button type="submit" className="btn">Subscribe</button>
          </form>
          {subscribed && <p style={{ width: '100%', color: '#4ade80', marginTop: '8px' }}>Subscribed successfully!</p>}
        </div>
      </div>
    </>
  );
};
