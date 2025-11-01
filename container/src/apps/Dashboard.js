import React, { useRef, useEffect } from 'react';
import { mount, unmount } from 'dashboard/App';

const Dashboard = () => {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;

    if (element) {
      mount(element);

      return () => {
        Promise.resolve().then(() => unmount());
      };
    }
  }, []);

  return <div ref={ref}></div>;
};

export default Dashboard;
