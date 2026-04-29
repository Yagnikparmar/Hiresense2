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
      const res = await fetch("http://localhost:5000/api/apply", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ jobId }),
      });

      const data = await res.json();

      if (!res.ok) {
        return rejectWithValue(data.message);
      }

      return data.application; // 👈 IMPORTANT
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchAppliedJobs = createAsyncThunk(
  "jobs/fetchAppliedJobs",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("http://localhost:5000/api/applications/me", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const data = await res.json();
      return data;
    } catch (error) {
      return rejectWithValue("Failed to fetch applied jobs");
    }
  }
);

export const fetchLocations = createAsyncThunk(
  "jobs/fetchLocations",
  async () => {
    const res = await axios.get("/locations");
    // console.log("API RESPONSE:"); // 🔍 debug

    return res.data;
  }
);

const initialState = {
  jobsList: [],
  appliedJobs: [],
  locations: [],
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
      .addCase(fetchAppliedJobs.fulfilled, (state, action) => {
        state.appliedJobs = action.payload;
      })
      .addCase(fetchLocations.fulfilled, (state, action) => {
        state.locations = action.payload;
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
