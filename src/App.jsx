import React from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';

function App() {
  return (
    <div>
      <Navbar />
      <div style={{ display: 'flex' }}>
        <Sidebar />
        <div style={{ flex: 1, padding: '20px' }}>
          <h2>Welcome to Student Performance Tracker Practice</h2>
          <Dashboard />
        </div>
      </div>
    </div>
  );
}

export default App;