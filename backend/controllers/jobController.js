import Job from "../models/Job.js";

export const listJobs = async (req, res) => {
  try {
    const { location, experience, search } = req.query;
    const query = { status: "Active" };
    
    if (search) {
      query.$or = [
        { title: { $regex: "java", $options: "i" } },
        { company: { $regex: String(search), $options: "i" } },
      ];
    }

    if (location) {
      query.location = { $regex: String(location), $options: "i" };
    }

    if (experience) {
      query.experience = { $regex: String(experience), $options: "i" };
    }

    console.log("FINAL QUERY:", query); 

    const jobs = await Job.find(query).sort({ createdAt: -1 });

    return res.status(200).json(jobs);
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch jobs" });
  }
};

export const listAdminJobs = async (req, res) => {
  try {
    const jobs = await Job.find({}).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, jobs });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch admin jobs" });
  }
};

export const createJob = async (req, res) => {
  try {
    const { title, company, location, salary, experience, type, description } =
      req.body;

    if (!title || !String(title).trim()) {
      return res
        .status(400)
        .json({ success: false, message: "Job title is required" });
    }

    const job = await Job.create({
      title: String(title).trim(),
      company: company ? String(company).trim() : "HireSense",
      location: location ? String(location).trim() : "",
      salary: salary ? String(salary).trim() : "",
      experience: experience ? String(experience).trim() : "",
      type: type ? String(type).trim() : "Full-time",
      description: description ? String(description).trim() : "",
      createdBy: req.user._id,
    });

    return res
      .status(201)
      .json({ success: true, message: "Job posted successfully", job });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Failed to create job" });
  }
};

export const toggleJobStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const job = await Job.findById(id);

    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found" });
    }

    job.status = job.status === "Active" ? "Closed" : "Active";
    await job.save();

    return res
      .status(200)
      .json({ success: true, message: "Job status updated", job });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Failed to update job status" });
  }
};

export const getLocations = async (req, res) => {
  try {
    let locations = await Job.distinct("location");

    locations = locations.filter(
      (loc) => loc && loc.trim() !== ""
    );

    res.json(locations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};