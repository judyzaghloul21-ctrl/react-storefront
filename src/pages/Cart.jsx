import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2 } from 'lucide-react';

export const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="container py-8 mt-8" style={{ textAlign: 'center', minHeight: '50vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h2 style={{ marginBottom: '16px' }}>Your cart is empty</h2>
        <p className="text-muted" style={{ marginBottom: '24px' }}>Looks like you haven't added anything to your cart yet.</p>
        <Link to="/products" className="btn">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container py-8 mt-8">
      <h1 style={{ marginBottom: '32px' }}>Shopping Cart</h1>
      
      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '48px', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {cartItems.map((item) => (
            <div key={item.id} className="flex" style={{ gap: '24px', padding: '24px', backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)' }}>
              <div style={{ width: '100px', height: '100px', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--radius)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '10px' }}>
                <img src={item.image} alt={item.title} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
              </div>
              
              <div className="flex-col" style={{ flex: 1, justifyContent: 'space-between' }}>
                <div className="flex-between" style={{ alignItems: 'flex-start' }}>
                  <div>
                    <h3 className="product-name" style={{ fontSize: '1rem', marginBottom: '4px' }}>{item.title}</h3>
                    <span className="text-muted text-sm">{item.category}</span>
                  </div>
                  <div className="product-price" style={{ fontSize: '1.125rem' }}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
                
                <div className="flex-between">
                  <div className="quantity-selector">
                    <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                    <input type="number" className="qty-input" value={item.quantity} readOnly />
                    <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <button className="icon-btn" onClick={() => removeFromCart(item.id)} style={{ color: '#ef4444' }}>
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '32px' }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: '24px' }}>Order Summary</h2>
          
          <div className="flex-between" style={{ marginBottom: '16px' }}>
            <span className="text-muted">Subtotal</span>
            <span style={{ fontWeight: 500 }}>${cartTotal.toFixed(2)}</span>
          </div>
          
          <div className="flex-between" style={{ marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid var(--border)' }}>
            <span className="text-muted">Shipping</span>
            <span style={{ fontWeight: 500 }}>$10.00</span>
          </div>
          
          <div className="flex-between" style={{ marginBottom: '32px' }}>
            <span style={{ fontSize: '1.25rem', fontWeight: 600 }}>Total</span>
            <span className="product-price" style={{ fontSize: '1.5rem' }}>${(cartTotal + 10).toFixed(2)}</span>
          </div>
          
          <button className="btn" style={{ width: '100%', padding: '16px' }}>Proceed to Checkout</button>
        </div>
      </div>
    </div>
  );
};
