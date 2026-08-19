import React, { useState } from 'react';

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }
  };

  return (
    <div className="container py-8 mt-8" style={{ maxWidth: '600px' }}>
      <h1 style={{ marginBottom: '16px' }}>Contact Us</h1>
      <p className="text-muted" style={{ marginBottom: '32px' }}>Have a question or feedback? We would love to hear from you. Fill out the form below and we'll get back to you as soon as possible.</p>
      
      {submitted && (
        <div style={{ backgroundColor: '#dcfce7', color: '#166534', padding: '16px', borderRadius: 'var(--radius)', marginBottom: '24px', border: '1px solid #bbf7d0' }}>
          Thank you for reaching out! Your message has been sent successfully.
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label htmlFor="name" className="form-label">Name</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            className="form-control" 
            value={formData.name}
            onChange={handleChange}
            style={{ borderColor: errors.name ? '#ef4444' : '' }}
          />
          {errors.name && <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '4px', display: 'block' }}>{errors.name}</span>}
        </div>
        
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label htmlFor="email" className="form-label">Email</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            className="form-control" 
            value={formData.email}
            onChange={handleChange}
            style={{ borderColor: errors.email ? '#ef4444' : '' }}
          />
          {errors.email && <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '4px', display: 'block' }}>{errors.email}</span>}
        </div>
        
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label htmlFor="message" className="form-label">Message</label>
          <textarea 
            id="message" 
            name="message" 
            rows="5" 
            className="form-control" 
            value={formData.message}
            onChange={handleChange}
            style={{ resize: 'vertical', borderColor: errors.message ? '#ef4444' : '' }}
          ></textarea>
          {errors.message && <span style={{ color: '#ef4444', fontSize: '0.875rem', marginTop: '4px', display: 'block' }}>{errors.message}</span>}
        </div>
        
        <button type="submit" className="btn" style={{ marginTop: '12px' }}>Send Message</button>
      </form>
    </div>
  );
};
