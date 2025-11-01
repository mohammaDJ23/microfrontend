import React from "react";

const InternalNavigation = () => {
  const handleNavigation = (path) => {;
    window.dispatchEvent(new CustomEvent('child-navigation', {
      detail: { path, replace: false }
    }));
  };

  return (
    <nav style={{ padding: '15px', borderBottom: '1px solid #ddd', marginBottom: '20px' }}>
      <button 
        onClick={() => handleNavigation('/dashboard')}
        style={{ 
          marginRight: '10px', 
          padding: '8px 16px',
          backgroundColor: '#007acc',
          color: 'black',
          border: '1px solid #ccc',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Go To Dashboard
      </button>
    </nav>
  );
};

export default InternalNavigation;
