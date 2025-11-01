import React from 'react';
import InternalNavigation from "./IntervalNavigation";
import NavigationSync from "./NavigationSync";
import List from './list';

const Home = ({ basePath }) => {
  return <div style={{ border: '2px solid #007acc', borderRadius: '8px', margin: '10px', padding: '10px' }}>
    <h3 style={{ color: '#007acc', marginBottom: '10px' }}>Products</h3>
    <InternalNavigation />
    <NavigationSync basePath={basePath} />
    <List />
    </div>;
};

export default Home;
