import React, { useRef, useEffect } from 'react';
import { mount, unmount } from 'products/App';

const Products = () => {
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

export default Products;
