import React from 'react';

const Services = () => (
  <div style={{ padding: '20px' }}>
    <h2>Services</h2>
    <div style={{ marginTop: '20px' }}>
      <button 
        onClick={() => window.dispatchEvent(new CustomEvent('child-navigation', {
          detail: { path: '/products', replace: false }
        }))}
        style={{ padding: '10px 20px', marginRight: '10px' }}
      >
        Go to Products
      </button>
      <button 
        onClick={() => window.dispatchEvent(new CustomEvent('child-navigation', {
          detail: { path: '/users', replace: false }
        }))}
        style={{ padding: '10px 20px' }}
      >
        Go to Users
      </button>
    </div>
  </div>
);

export default Services;
