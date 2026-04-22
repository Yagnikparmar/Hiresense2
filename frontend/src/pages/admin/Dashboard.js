// Dashboard.jsx
import React from 'react';
import { Card, CardHeader, CardContent } from '../../components/common/Card';
import './Dashboard.css';

const Dashboard = () => {
  const jobsCount = 3;
  const applicationsCount = 146;
  const interviewsCount = 12;

  return (
    <div className="admin-page container dashboard-container">

      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Dashboard Overview</h1>
          <p className="dashboard-subtitle">
            Key hiring metrics and pipeline health in one place.
          </p>
        </div>
      </div>

      {/* STATS CARDS */}
      <div className="dashboard-sections">

        <div className="stats-grid">

          <Card className="card-primary">
            <CardContent className="card-center">
              <h3 className="card-number">{jobsCount}</h3>
              <p className="card-label">Total Jobs Posted</p>
            </CardContent>
          </Card>

          <Card className="card-secondary">
            <CardContent className="card-center">
              <h3 className="card-number">{applicationsCount}</h3>
              <p className="card-label">Total Applications</p>
            </CardContent>
          </Card>

          <Card className="card-accent">
            <CardContent className="card-center">
              <h3 className="card-number">{interviewsCount}</h3>
              <p className="card-label">Interviews Scheduled</p>
            </CardContent>
          </Card>

        </div>

        {/* CHART PLACEHOLDER */}
        <Card>
          <CardContent>
            <div className="chart-placeholder">
              <p>[ Hiring funnel chart placeholder ]</p>
            </div>
          </CardContent>
        </Card>

      </div>

      {/* RECENT ACTIVITY */}
      <Card>
        <CardHeader>Recent Activity</CardHeader>
        <CardContent>
          <p className="recent-text">
            Track new job postings, candidate activity, and hiring velocity from the admin hub.
          </p>
        </CardContent>
      </Card>

    </div>
  );
};

export default Dashboard;

