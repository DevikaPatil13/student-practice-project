import React from 'react';
import StudentCard from '../components/StudentCard';

const Dashboard = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h3>Dashboard Overview</h3>
      <StudentCard />
    </div>
  );
};

export default Dashboard;