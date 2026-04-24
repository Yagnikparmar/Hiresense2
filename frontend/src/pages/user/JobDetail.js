import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchJobs, applyForJob, fetchAppliedJobs } from "../../redux/slices/jobsSlice";
import { Card, CardHeader, CardContent } from "../../components/common/Card";
import Button from "../../components/common/Button";

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { jobsList, loading, appliedJobs } = useSelector((state) => state.jobs);

  const [job, setJob] = useState(null);

  useEffect(() => {
    dispatch(fetchAppliedJobs());
  }, [dispatch]);

  useEffect(() => {
    if (jobsList.length === 0) {
      dispatch(fetchJobs({}));
    } else {
      const foundJob = jobsList.find((j) => (j._id || j.id) === id);
      if (foundJob) {
        setJob(foundJob);
      } else {
        console.warn("Job not found");
      }
    }
  }, [id, jobsList, dispatch]);

  const handleApply = (e, jobId) => {
    e.preventDefault();
    dispatch(applyForJob(jobId));
  };

  const isApplied = (jobId) => {
    return appliedJobs.some((app) => app.job === jobId);
  };

  if (loading || (!job && jobsList.length === 0)) {
    return (
      <div className="container py-8 text-center">
        <div className="loader-spinner"></div>
        <p>Loading job details...</p>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="container py-8 text-center">
        <h2>Job Not Found</h2>
        <p>The job you are looking for does not exist or has been removed.</p>
        <Button
          variant="outline"
          className="mt-3"
          onClick={() => navigate("/jobs")}
        >
          Back to Jobs
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-8" style={{ animation: "fadeIn 0.3s" }}>
      <Button variant="text" onClick={() => navigate("/jobs")} className="mb-3">
        &larr; Back to all jobs
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Main Details */}
        <div className="md:col-span-2" style={{ gridColumn: "span 2" }}>
          <Card>
            <CardContent>
              <h1 className="text-2xl mb-1 text-nav-bg">{job.title}</h1>
              <p className="text-xl text-primary font-medium mb-3">
                {job.company}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className="job-tag bg-gray-100">{job.location}</span>
                <span className="job-tag bg-gray-100">{job.type}</span>
                <span className="job-tag bg-green">{job.salary}</span>
                <span className="job-tag bg-gray-100">{job.experience}</span>
              </div>

              <div className="mt-4 pt-4 border-t">
                <h3 className="mb-2 text-lg">Job Description</h3>
                <div className="text-muted" style={{ lineHeight: "1.8" }}>
                  Join our dynamic team at {job.company} as a {job.title}. In
                  this role, you will be responsible for building scalable
                  solutions and driving innovation. We are looking for
                  passionate individuals with a proven track record.
                  <br />
                  <br />
                  <strong>Key Responsibilities:</strong>
                  <ul style={{ marginLeft: "1.5rem", marginTop: "0.5rem" }}>
                    <li>
                      Develop and maintain high-quality software features.
                    </li>
                    <li>
                      Collaborate with cross-functional teams to design and
                      implement new functionalities.
                    </li>
                    <li>
                      Optimize applications for maximum speed and scalability.
                    </li>
                    <li>
                      Participate in code reviews to maintain code quality
                      standard.
                    </li>
                  </ul>
                  <br />
                  <strong>Requirements:</strong>
                  <ul style={{ marginLeft: "1.5rem", marginTop: "0.5rem" }}>
                    <li>Minimum {job.experience} of relevant experience.</li>
                    <li>
                      Strong problem-solving skills and willingness to learn.
                    </li>
                    <li>Excellent communication and teamwork abilities.</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar Actions */}
        <div>
          <Card className="sticky" style={{ top: "90px" }}>
            <CardHeader>Ready to Join?</CardHeader>
            <CardContent className="text-center">
              <p className="mb-3 text-sm text-muted">
                Your SmartHire profile will be used for this application. Ensure
                your details are up to date!
              </p>

              {isApplied(job._id) ? (
                <div className="bg-green-50 p-3 rounded-md border border-green-200 text-success mb-3">
                  <strong>You have applied for this position!</strong>
                  <p className="text-sm mt-1">Status: Under Review</p>
                </div>
              ) : (
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={(e) => handleApply(e, job._id)}
                >
                  1-Click Apply Now
                </Button>
              )}

              <Button
                variant="outline"
                size="sm"
                fullWidth
                className="mt-2 text-muted"
              >
                Save for Later
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
