import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const NavigationSync = ({ basePath }) => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleContainerNavigation = (event) => {
      const { path } = event.detail;
      
      if (path.startsWith(basePath)) {
        const internalPath = path.replace(basePath, '') || '/';
        if (internalPath !== location.pathname) {
          navigate(internalPath);
        }
      }
    };

    window.addEventListener('container-navigation', handleContainerNavigation);
    return () => window.removeEventListener('container-navigation', handleContainerNavigation);
  }, [navigate, location, basePath]);

  useEffect(() => {
    const fullPath = `${basePath}${location.pathname}`;
    window.dispatchEvent(new CustomEvent('child-navigation', {
      detail: { path: fullPath }
    }));
  }, [location.pathname, basePath]);

  return null;
};

export default NavigationSync;
