import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="grid footer-grid">
          <div>
            <Link to="/" className="footer-logo">Store<span>Front</span></Link>
            <p style={{ marginBottom: '24px' }}>A clean, modern storefront built as a Mindset Training frontend project.</p>
          </div>
          <div>
            <h4 className="footer-title">Shop</h4>
            <ul className="footer-links">
              <li><Link to="/products">All Products</Link></li>
              <li><a href="#">New Arrivals</a></li>
              <li><a href="#">Best Sellers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="footer-title">Company</h4>
            <ul className="footer-links">
              <li><a href="#">About</a></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><a href="#">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="footer-title">Follow</h4>
            <div className="social-icons">
              <a href="#" className="social-icon">f</a>
              <a href="#" className="social-icon">t</a>
              <a href="#" className="social-icon">in</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} StoreFront. Mindset Training - Frontend Level 1 Project.
        </div>
      </div>
    </footer>
  );
};
