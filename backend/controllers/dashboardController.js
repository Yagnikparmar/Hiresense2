import User from "../models/User.js";
import Job from "../models/Job.js";    
import Application from "../models/Application.js"; 

export const getUserDashboard = async (req, res) => {
  try {
    const userId = req.user.id;    
    // console.log("User ID in Dashboard Controller:", userId);
    const applications = await Application.find({ user: userId }).populate("job");

    res.json({
      success: true,
      applications
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getAdminDashboard = async (req, res) => {
  try {
    const users = await User.countDocuments();
    const jobs = await Job.countDocuments();
    const applications = await Application.countDocuments();

    const recentUsers = await User.find().sort({ createdAt: -1 }).limit(5);

    res.json({
      success: true,
      stats: {
        users,
        jobs,
        applications
      },
      recentUsers
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};