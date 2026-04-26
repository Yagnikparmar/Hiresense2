import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { fetchJobs, applyForJob } from "../../redux/slices/jobsSlice";
import { Card, CardContent } from "../../components/common/Card";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import "./Jobs.css";

const Jobs = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { jobsList, loading } = useSelector((state) => state.jobs);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    location: "",
    experience: "",
    salary: "",
  });

  useEffect(() => {
  if (jobsList.length === 0) {
    dispatch(fetchJobs({}));
  }
  }, [dispatch, jobsList.length]);

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchApplied = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/applications/me", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });

        const data = await res.json();
        setAppliedJobs(data);

      } catch (error) {
        console.error(error);
      }
    };

    fetchApplied();
  }, [isAuthenticated]);

  const handleFilterChange = (e) => {
    const { id, value } = e.target;
    const newFilters = { ...filters, [id]: value };

    setFilters(newFilters);
    dispatch(fetchJobs(newFilters)); // ✅ send to backend
  };
  
  const handleApply = async (e, jobId) => {
    e.preventDefault();
    e.stopPropagation();

    // if (!isAuthenticated) {
    //   alert("Please login to apply");
    //   return;
    // }
    const res = await dispatch(applyForJob(jobId));

    if (res.meta.requestStatus === "fulfilled") {
      setAppliedJobs((prev) => [...prev, res.payload]); // ✅ update instantly
    }
  };

  const isApplied = (jobId) => {
    return appliedJobs.some(
      (app) => app.job?.toString() === jobId.toString()
    );
  };

  // Simple local filter logic since we mock the backend
  const filteredJobs = jobsList.filter((job) => {
    const matchSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchLoc = filters.location
      ? job.location.toLowerCase().includes(filters.location.toLowerCase())
      : true;
    const matchExp = filters.experience
      ? job.experience.toLowerCase().includes(filters.experience.toLowerCase())
      : true;

    return matchSearch && matchLoc && matchExp;
  });

  return (
    <div className="jobs-page container py-8">
      <div className="text-center mb-4">
        <h2>Find Your Next Opportunity</h2>
        <p className="text-muted">
          Browse thousands of jobs that match your exact skillset.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Filters Sidebar */}
        <div className="filter-sidebar">
          <Card>
            <CardContent>
              <h3 className="mb-3 font-bold">Filters</h3>

              <div className="filter-group">
                <Input
                  id="search"
                  placeholder="Job Title or Company"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="filter-group mt-2">
                <label className="input-label">Location</label>
                <select
                  id="location"
                  className="filter-select"
                  value={filters.location}
                  onChange={handleFilterChange}
                >
                  <option value="">All Locations</option>
                  <option value="Remote">Remote</option>
                  <option value="New York">New York</option>
                  <option value="San Francisco">San Francisco</option>
                </select>
              </div>

              <div className="filter-group mt-3">
                <label className="input-label">Experience Level</label>
                <select
                  id="experience"
                  className="filter-select"
                  value={filters.experience}
                  onChange={handleFilterChange}
                >
                  <option value="">All Levels</option>
                  <option value="Entry">Entry Level (0-2 Yrs)</option>
                  <option value="Mid">Mid Level (2-5 Yrs)</option>
                  <option value="Senior">Senior (5+ Yrs)</option>
                </select>
              </div>

              <div className="mt-4">
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => {
                    setSearchTerm("");
                    setFilters({ location: "", experience: "", salary: "" });
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Job Listings */}
        <div
          className="job-listings md:col-span-3"
          style={{ gridColumn: "span 3" }}
        >
          {loading && jobsList.length === 0 ? (
            <div className="text-center py-4">
              <div className="loader-spinner"></div>
              <p>Loading jobs...</p>
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="text-center py-4 bg-white rounded-lg shadow-sm border p-4">
              <h3 className="text-muted">No jobs found</h3>
              <p>Try adjusting your search criteria</p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <div className="jobs-count text-sm text-muted mb-2">
                Showing {filteredJobs.length}{" "}
                {filteredJobs.length === 1 ? "job" : "jobs"}
              </div>

              {filteredJobs.map((job) => (
                <Link
                  to={`/jobs/${job._id || job.id}`}
                  key={job._id || job.id}
                  style={{ textDecoration: "none" }}
                >
                  <Card hoverable className="job-card">
                    <CardContent className="flex flex-col md:flex-row md:flex-between gap-3">
                      <div className="job-info">
                        <h3 className="job-title">{job.title}</h3>
                        <p className="job-company font-medium text-primary">
                          {job.company}
                        </p>

                        <div className="job-tags mt-2 flex flex-wrap gap-2">
                          <span className="job-tag bg-gray-100">
                            {job.location}
                          </span>
                          <span className="job-tag bg-gray-100">
                            {job.type}
                          </span>
                          <span className="job-tag bg-green">{job.salary}</span>
                        </div>
                      </div>

                      <div className="job-action flex flex-col justify-center">
                        {isApplied(job._id || job.id) ? (
                          <Button
                            variant="outline"
                            style={{
                              borderColor: "var(--color-success)",
                              color: "var(--color-success)",
                            }}
                            disabled
                          >
                            Applied ✅
                          </Button>
                        ) : (
                          <Button
                            variant="primary"
                            onClick={(e) => handleApply(e, job._id || job.id)}
                          >
                            1-Click Apply
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
