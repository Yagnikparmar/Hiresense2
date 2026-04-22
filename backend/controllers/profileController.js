import User from "../models/User.js";

const sanitizeSkills = (skills) => {
  if (Array.isArray(skills)) {
    return skills.map((item) => String(item).trim()).filter(Boolean);
  }

  if (typeof skills === "string") {
    return skills
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

const buildProfileCompletion = (user) => {
  return Boolean(
    user.name &&
    user.email &&
    user.phone &&
    user.title &&
    user.location &&
    user.skills.length,
  );
};

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    return res.status(200).json({ success: true, user });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Failed to fetch profile" });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "phone",
      "location",
      "title",
      "education",
      "experience",
      "skills",
      "avatar",
    ];
    const updateData = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updateData[field] = req.body[field];
      }
    }

    if (typeof updateData.name === "string") {
      updateData.name = updateData.name.trim();
    }

    if (typeof updateData.phone === "string") {
      updateData.phone = updateData.phone.trim();
    }

    if (typeof updateData.location === "string") {
      updateData.location = updateData.location.trim();
    }

    if (typeof updateData.title === "string") {
      updateData.title = updateData.title.trim();
    }

    if (typeof updateData.education === "string") {
      updateData.education = updateData.education.trim();
    }

    if (typeof updateData.experience === "string") {
      updateData.experience = updateData.experience.trim();
    }

    if (Object.prototype.hasOwnProperty.call(updateData, "skills")) {
      updateData.skills = sanitizeSkills(updateData.skills);
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    Object.assign(user, updateData);
    user.profileCompleted = buildProfileCompletion(user);
    await user.save();

    return res
      .status(200)
      .json({ success: true, message: "Profile updated successfully", user });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Failed to update profile" });
  }
};
