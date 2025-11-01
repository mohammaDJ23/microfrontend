import React from "react";
import { useLocation } from "react-router-dom";

const InternalNavigation = ({ basePath }) => {
  const location = useLocation();

  const handleNavigation = (path) => {
    const fullPath = `${basePath}${path}`;
    window.dispatchEvent(new CustomEvent('child-navigation', {
      detail: { path: fullPath, replace: false }
    }));
  };

  return (
    <nav style={{ padding: '15px', borderBottom: '1px solid #ddd', marginBottom: '20px' }}>
      <button 
        onClick={() => handleNavigation('/settings')}
        style={{ 
          marginRight: '10px', 
          padding: '8px 16px',
          backgroundColor: location.pathname === '/settings' ? '#007acc' : '#f0f0f0',
          color: location.pathname === '/settings' ? 'white' : 'black',
          border: '1px solid #ccc',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Settings
      </button>
      <button 
        onClick={() => handleNavigation('/services')}
        style={{ 
          padding: '8px 16px',
          backgroundColor: location.pathname === '/services' ? '#007acc' : '#f0f0f0',
          color: location.pathname === '/services' ? 'white' : 'black',
          border: '1px solid #ccc',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Services
      </button>
    </nav>
  );
};

export default InternalNavigation;
