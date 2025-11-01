import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const NavigationSync = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const event = new CustomEvent('container-navigation', {
      detail: {
        path: location.pathname,
        search: location.search,
        hash: location.hash,
        state: location.state
      }
    });
    window.dispatchEvent(event);
  }, [location]);

  useEffect(() => {
    const handleChildNavigation = (event) => {
      const { path, replace = false } = event.detail;
      if (path !== location.pathname) {
        navigate(path, { replace });
      }
    };

    window.addEventListener('child-navigation', handleChildNavigation);
    return () => window.removeEventListener('child-navigation', handleChildNavigation);
  }, [navigate, location]);

  return null;
};

export default NavigationSync;
