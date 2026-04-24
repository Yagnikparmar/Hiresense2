import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardContent } from '../../components/common/Card';
import Button from '../../components/common/Button';
import './Applications.css';

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const userApplications = applications.map((app) => ({
    id: app._id,
    title: app.job?.title || "Unknown Job",
    company: app.job?.company || "Unknown Company",
    date: new Date(app.createdAt).toLocaleDateString(),
status: app.status?.toLowerCase() || "applied"
  }));

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("http://localhost:5000/api/dashboard/user", {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        const data = await res.json();
        console.log("Applications API:", data);

        if (data.success) {
          setApplications(data.applications);
        }

      } catch (error) {
        console.error(error);
      }
    };

    fetchApplications();
  }, []);
  
  const getStatusBadge = (status) => {
    switch (status) {
      case 'applied':
        return <span className="status-badge bg-blue">Applied</span>;
      case 'reviewed':
        return <span className="status-badge bg-orange">Under Review</span>;
      case 'selected':
        return <span className="status-badge bg-green">Selected</span>;
      case 'rejected':
        return <span className="status-badge bg-red">Rejected</span>;
      default:
        return <span className="status-badge bg-gray">Unknown</span>;
    }
  };
  return (
    <div className="dashboard-page container py-8">
      <div className="flex flex-col md:flex-row md:flex-between align-center mb-4">
        <div>
          <h2>My Applications</h2>
          <p className="text-muted">Review all the jobs you've applied to and track your progress.</p>
        </div>
      
      </div>

      <Card>
        <CardHeader className="flex flex-between">
          <span>Applications</span>
          <span className="text-sm text-muted">{userApplications.length} application{userApplications.length === 1 ? '' : 's'}</span>
        </CardHeader>
        <CardContent>
          {userApplications.length === 0 ? (
            <div className="text-center py-4 bg-gray-50 rounded">
              <p className="text-muted">You haven't applied to any jobs yet.</p>
              <Link to="/jobs">
                <Button variant="outline" className="mt-2">Find Jobs</Button>
              </Link>
            </div>
          ) : (
            <div className="application-list">
              {userApplications.map((app, index) => (
                <div key={index} className="application-list-item">
                  <div className="app-info">
                    <div className="app-company-logo">{app.company.charAt(0)}</div>
                    <div>
                      <h4 className="app-title">{app.title}</h4>
                      <p className="text-sm text-muted">{app.company} • Applied on {app.date}</p>
                    </div>
                  </div>
                  <div className="app-status">{getStatusBadge(app.status)}</div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Applications;
