import React from 'react';
import { MemoryRouter, Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Home from './components/Home';

const App = () => {
  const basePath = '/products';

  if (window.IS_INSIDE_CONTAINER) {
    return <MemoryRouter>
      <Routes>
        <Route path='/' element={<Home basePath={basePath} />} />
        <Route path='*' element={<Navigate to='/' />} />
      </Routes>
    </MemoryRouter>;
  }

  return <Router>
    <Routes>
      <Route path='/' element={<Home basePath={basePath} />} />
      <Route path='*' element={<Navigate to='/' />} />
    </Routes>
  </Router>;
};

export default App;
