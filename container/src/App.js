import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Loading from './components/Loading';
import NavigationSync from './components/NavigationSync';
import Navigation from './components/Navigation';
import Home from './components/Home';

const Dashboard = lazy(() => import('./apps/Dashboard'));
const Products = lazy(() => import('./apps/Products'));
const Users = lazy(() => import('./apps/Users'));

const App = () => {
  return (
    <Router>
      <NavigationSync />
      <Navigation />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard/*" element={<Dashboard />} />
          <Route path="/products/*" element={<Products />} />
          <Route path="/users/*" element={<Users />} />
          <Route path="*" element={<Navigate to='/' />} />
        </Routes>
      </Suspense>
    </Router>
  );
};

export default App;
