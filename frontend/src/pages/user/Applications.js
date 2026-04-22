import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardContent } from '../../components/common/Card';
import Button from '../../components/common/Button';
import './Dashboard.css';

const Applications = () => {
  const { appliedJobs, jobsList } = useSelector((state) => state.jobs);

  const userApplications = appliedJobs.map((app) => {
    const jobData = jobsList.find((job) => job.id === app.jobId) || {};
    return {
      ...app,
      title: jobData.title || 'Unknown Job',
      company: jobData.company || 'Unknown Company',
      date: new Date().toLocaleDateString(),
      status: app.status || 'Applied',
    };
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Applied':
        return <span className="status-badge bg-blue">Applied</span>;
      case 'Under Review':
        return <span className="status-badge bg-orange">Under Review</span>;
      case 'Shortlisted':
        return <span className="status-badge bg-green">Shortlisted</span>;
      case 'Interview':
        return <span className="status-badge bg-purple">Interview</span>;
      case 'Rejected':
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
