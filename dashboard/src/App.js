import React from 'react';
import { Routes, Route, BrowserRouter as Router, MemoryRouter, Navigate } from 'react-router-dom';
import InternalNavigation from './components/IntervalNavigation';
import Services from './components/Services';
import Settings from './components/Settings';
import NavigationSync from './components/NavigationSync';

const App = () => {
  const basePath = '/dashboard';

  const elements = <div style={{ border: '2px solid #007acc', borderRadius: '8px', margin: '10px', padding: '10px' }}>
    <h3 style={{ color: '#007acc', marginBottom: '10px' }}>Dashboard</h3>
    <NavigationSync basePath={basePath} />
    <InternalNavigation basePath={basePath} />
    <Routes>
      <Route path="/services" element={<Services />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="*" element={<Navigate to='/services' />} />
    </Routes>
  </div>;

  if (window.IS_INSIDE_CONTAINER) {
    return <MemoryRouter>{elements}</MemoryRouter>;
  }

  return <Router>{elements}</Router>;
};

export default App;
