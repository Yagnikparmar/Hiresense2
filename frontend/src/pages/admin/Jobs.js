import React, { useEffect, useState } from "react";
import { Card, CardHeader, CardContent } from "../../components/common/Card";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import axios from "../../utils/axios";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [newJob, setNewJob] = useState({
    title: "",
    salary: "",
    experience: "",
  });

  const fetchJobs = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await axios.get("/jobs/admin/list");
      setJobs(Array.isArray(data?.jobs) ? data.jobs : []);
    } catch (fetchError) {
      setError(fetchError.response?.data?.message || "Failed to load jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const toggleJobStatus = async (id) => {
    try {
      await axios.patch(`/jobs/${id}/status`);
      fetchJobs();
    } catch (toggleError) {
      setError(
        toggleError.response?.data?.message || "Failed to update job status",
      );
    }
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();

    if (!newJob.title.trim()) return;

    try {
      await axios.post("/jobs", {
        title: newJob.title,
        salary: newJob.salary,
        experience: newJob.experience,
        location: newJob.location,
      });

      setNewJob({
        title: "",
        salary: "",
        experience: "",
        location: "",
      });

      fetchJobs();
    } catch (createError) {
      setError(createError.response?.data?.message || "Failed to create job");
    }
  };

  return (
    <div className="admin-page container mx-auto space-y-6">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold">Job Management</h1>
          <p className="text-muted">
            Create new listings and manage existing roles.
          </p>
        </div>
      </div>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading && <p>Loading jobs...</p>}

      {/* CREATE JOB CARD */}
      <Card>
        <CardHeader>Create New Job Requirement</CardHeader>

        <CardContent>
          <form onSubmit={handleCreateJob}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <Input
                placeholder="Job Title"
                value={newJob.title}
                onChange={(e) =>
                  setNewJob({ ...newJob, title: e.target.value })
                }
                required
              />

              <Input
                placeholder="Salary Range"
                value={newJob.salary}
                onChange={(e) =>
                  setNewJob({ ...newJob, salary: e.target.value })
                }
              />

              <Input
                placeholder="Location"
                value={newJob.location}
                onChange={(e) =>
                  setNewJob({ ...newJob, location: e.target.value })
                }
              />
              <Input
                placeholder="Experience Level"
                value={newJob.experience}
                onChange={(e) =>
                  setNewJob({ ...newJob, experience: e.target.value })
                }
              />
            </div>

            <Button type="submit" variant="primary" className="mt-4">
              Post Job
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* JOB LIST TABLE */}
      <Card>
        <CardHeader>Manage Active Listings</CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="admin-table w-full">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Applicants</th>
                  <th>Salary</th>
                  <th>Experience</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {jobs.map((job) => (
                  <tr key={job._id}>
                    <td className="font-medium">{job.title}</td>

                    <td>{job.applicants || 0}</td>

                    <td className="text-muted">{job.salary || "N/A"}</td>

                    <td className="text-muted">{job.experience || "N/A"}</td>

                    <td>
                      <span
                        className={`px-2 py-1 rounded text-xs font-bold ${
                          job.status === "Active"
                            ? "bg-green-500 text-white"
                            : "bg-gray-400 text-white"
                        }`}
                      >
                        {job.status}
                      </span>
                    </td>

                    <td>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toggleJobStatus(job._id)}
                      >
                        Toggle Status
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Jobs;
