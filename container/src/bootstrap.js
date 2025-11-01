import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

window.IS_INSIDE_CONTAINER = true;

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
