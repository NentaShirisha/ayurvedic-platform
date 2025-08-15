import React from 'react';
import './Dashboard.css';

function Dashboard({ user }) {
  return (
    <div className="dashboard-bg">
      <div className="dashboard-card">
        <div className="dashboard-title">Welcome to Your Dashboard</div>
        <div className="dashboard-content">
          {/* Add dashboard widgets or info here */}
          <p>Hello, <b>{user?.name || 'User'}</b>!</p>
          <p>This is your health monitoring dashboard. You can add widgets, charts, or health data here.</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
