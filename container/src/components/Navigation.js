import React from "react";
import { Link } from "react-router-dom";

const Navigation = () => (
  <nav style={{ padding: '20px', borderBottom: '2px solid #eee', marginBottom: '20px' }}>
    <h1>Microfrontend Container</h1>
    <div style={{ display: 'flex', gap: '20px' }}>
      <Link to="/" style={{ textDecoration: 'none', color: '#007acc', fontWeight: 'bold' }}>Home</Link>
      <Link to="/dashboard" style={{ textDecoration: 'none', color: '#007acc', fontWeight: 'bold' }}>Dashboard</Link>
      <Link to="/products" style={{ textDecoration: 'none', color: '#007acc', fontWeight: 'bold' }}>Products</Link>
      <Link to="/users" style={{ textDecoration: 'none', color: '#007acc', fontWeight: 'bold' }}>Users</Link>
    </div>
  </nav>
);

export default Navigation;
