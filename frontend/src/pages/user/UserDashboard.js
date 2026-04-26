import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardContent } from '../../components/common/Card';
import Button from '../../components/common/Button';
import './UserDashboard.css';
import { useSelector } from "react-redux";

const Dashboard = () => {
  
  const { user } = useSelector((state) => state.auth);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // const applied = applications.filter(a => a.status === "applied").length;
  const applied = (applications || []).filter(a => a.status === "applied").length;
  const underReview = (applications || []).filter(a => a.status === "reviewed").length;
  const selected = (applications || []).filter(a => a.status === "selected").length;  
  const rejected = (applications || []).filter(a => a.status === "rejected").length;  

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/dashboard", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        const data = await res.json();
        setApplications(data.applications);

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return <div>Loading...</div>;

  // Replace your current userApplications definition with this:
  const userApplications = (applications || []).map(app => ({
    _id: app._id,
    jobId: app.job?._id,
    title: app.job?.title,
    company: app.job?.company,
    status: app.status?.toLowerCase(),
    date: app.createdAt ? new Date(app.createdAt).toLocaleDateString() : 'N/A',
  }));
    
  const getStatusBadge = (status) => {
    switch (status) {
      case 'applied': return <span className="status-badge bg-blue">Applied</span>;
      case 'reviewed': return <span className="status-badge bg-orange">Under Review</span>;
      case 'selected': return <span className="status-badge bg-green">Selected</span>;
      case 'rejected': return <span className="status-badge bg-red">Rejected</span>;
      default: return <span className="status-badge bg-gray">Unknown</span>;
    }
  };

  return (
    <div className="dashboard-page container py-8">

      {/* HEADER */}
      <div className="mb-6 flex flex-col md:flex-row md:flex-between align-center">
        <div>
          <h2 className="text-2xl font-bold">
            Welcome back, {user?.name || 'Candidate'}
          </h2>
          <p className="text-sm text-muted mt-1">
            Here is an overview of your job applications and progress.
          </p>
        </div>

        {/* <div className="mt-3 md:mt-0 flex gap-2">
          <Link to="/profile">
            <Button variant="outline">Edit Profile</Button>
          </Link>
          <Link to="/jobs">
            <Button variant="primary">Find Jobs</Button>
          </Link>
        </div> */}
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">

        <Card>
          <CardContent className="p-4 text-center">
            <h3 className="text-2xl font-bold text-primary">
              {applied}
            </h3>
            <p className="text-sm text-muted mt-1">Total Applications</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <h3 className="text-2xl font-bold text-orange-500">{underReview}</h3>
            <p className="text-sm text-muted mt-1">Under Review</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <h3 className="text-2xl font-bold text-green-600">{selected}</h3>
            <p className="text-sm text-muted mt-1">Shortlisted</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <h3 className="text-2xl font-bold text-purple-600">{rejected}</h3>
            <p className="text-sm text-muted mt-1">Rejected</p>
          </CardContent>
        </Card>

      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* APPLICATIONS */}
        <div className="md:col-span-2">
          <Card>
            <CardHeader className="flex flex-between">
              <span className="font-semibold">Recent Applications</span>
              <Link to="/applications">
                <Button variant="text" size="sm">View All</Button>
              </Link>
            </CardHeader>

            <CardContent>

              {userApplications.length === 0 ? (
                <div className="text-center py-6">
                  <p className="text-muted">No applications found yet.</p>
                  <Link to="/jobs">
                    <Button variant="outline" className="mt-3">
                      Start Applying
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">

                  {userApplications.map((app, index) => (
                    <div
                      key={app._id}
                      onClick={() => navigate(`/jobs/${app.jobId}`)}
                      className="flex justify-between items-center p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-all"
                    >
                      {/* LEFT */}
                      <div>
                        <h4 className="font-semibold text-primary">{app.title || "Position Title"}</h4>
                        <p className="text-sm text-muted">
                          {app.company || "Company Name"} • {app.date}
                        </p>
                      </div>

                      {/* RIGHT */}
                      <div className="flex items-center gap-2">
                        {getStatusBadge(app.status)}
                        <span className="text-gray-400">→</span>
                      </div>
                    </div>
                  ))}

                </div>
              )}

            </CardContent>
          </Card>
        </div>

        {/* SIDE PANEL */}
        <div className="space-y-4">

          <Card>
            <CardHeader>Upcoming Interviews</CardHeader>
            <CardContent>
              <p className="text-sm text-muted text-center py-4">
                No interviews scheduled yet
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>Profile Strength</CardHeader>
            <CardContent>

              <div className="flex justify-between mb-2">
                <span className="font-bold">85%</span>
                <span className="text-sm text-muted">Intermediate</span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full"
                  style={{ width: '85%' }}
                />
              </div>

              <p className="text-sm text-muted mt-3">
                Improve profile by adding projects
              </p>

              <Link to="/profile">
                <Button variant="text" size="sm" className="mt-2">
                  Complete Profile
                </Button>
              </Link>

            </CardContent>
          </Card>

        </div>

      </div>
    </div>
  );
};

export default Dashboard;