import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../utils/axios";

export const fetchJobs = createAsyncThunk(
  "jobs/fetchJobs",
  async (filters, { rejectWithValue }) => {
    try {
      const params = {};
      if (filters?.location) params.location = filters.location;
      if (filters?.experience) params.experience = filters.experience;
      if (filters?.searchTerm) params.search = filters.searchTerm;
      const response = await axios.get("/jobs", { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch jobs",
      );
    }
  },
);

export const applyForJob = createAsyncThunk(
  "jobs/applyForJob",
  async (jobId, { rejectWithValue }) => {
    try {
      // In future: const response = await axios.post(`/api/jobs/${jobId}/apply`);
      // return response.data;

      // Simulate network delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      return { jobId, status: "Applied", success: true };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to apply",
      );
    }
  },
);

const initialState = {
  jobsList: [],
  appliedJobs: [],
  loading: false,
  error: null,
};

const jobsSlice = createSlice({
  name: "jobs",
  initialState,
  reducers: {
    clearJobError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Jobs
      .addCase(fetchJobs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.loading = false;
        state.jobsList = action.payload;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Apply For Job
      .addCase(applyForJob.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(applyForJob.fulfilled, (state, action) => {
        state.loading = false;
        state.appliedJobs.push(action.payload);
      })
      .addCase(applyForJob.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearJobError } = jobsSlice.actions;
export default jobsSlice.reducer;
