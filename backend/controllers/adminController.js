import User from "../models/User.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: "admin" } })
      .sort({ createdAt: -1 })
      .lean(); 

    return res.status(200).json(users);
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch users" });
  }
};
