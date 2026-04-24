// Dashboard.jsx

import React, { useEffect, useState } from 'react';
import { Card, CardHeader, CardContent } from '../../components/common/Card';
import './AdminDashboard.css';
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const Dashboard = () => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const token = localStorage.getItem("token");
        console.log(localStorage.getItem("token"));
        
        const res = await fetch("http://localhost:5000/api/dashboard/admin", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await res.json();
        console.log("Dashboard API:", data);

        if (data.success) {
          setStats(data.stats);
        }

      } catch (error) {
        console.error("Dashboard error:", error);
      }
    };

    fetchDashboard();
  }, []);

const jobsCount = stats?.jobs || 0;
const applicationsCount = stats?.applications || 0;
const interviewsCount = stats?.interviews || 0; 

if (!stats) {
  return <p>Loading dashboard...</p>;
}

const chartData = {
  labels: ["Users", "Jobs", "Applications"],
  datasets: [
    {
      label: "Dashboard Stats",
      data: [
        stats?.users || 0,
        stats?.jobs || 0,
        stats?.applications || 0
      ]
    }
  ]
};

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
              <Bar data={chartData} />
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

