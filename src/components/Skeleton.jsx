import React from 'react';

export const SkeletonProductCard = () => {
  return (
    <div className="product-card" style={{ animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }}>
      <div className="product-img-wrapper" style={{ backgroundColor: 'var(--bg-secondary)', height: '200px' }}></div>
      <div className="product-info">
        <div style={{ height: '12px', width: '40%', backgroundColor: 'var(--bg-secondary)', marginBottom: '8px', borderRadius: '4px' }}></div>
        <div style={{ height: '20px', width: '80%', backgroundColor: 'var(--bg-secondary)', marginBottom: '12px', borderRadius: '4px' }}></div>
        <div className="product-price-row">
          <div style={{ height: '24px', width: '30%', backgroundColor: 'var(--bg-secondary)', borderRadius: '4px' }}></div>
          <div style={{ height: '32px', width: '30%', backgroundColor: 'var(--bg-secondary)', borderRadius: '4px' }}></div>
        </div>
      </div>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: .5; }
        }
      `}</style>
    </div>
  );
};
