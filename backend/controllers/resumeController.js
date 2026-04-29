import User from "../models/User.js";

export const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const user = await User.findById(req.user.id);

    // ✅ push new resume
    user.resumes.push(req.file.filename);

    await user.save();

    res.json({
      success: true,
      message: "Resume uploaded successfully",
      resumes: user.resumes,
    });

  } catch (error) {
    res.status(500).json({ message: "Upload failed" });
  }
};

export const updateResume = async (req, res) => {
  try {
    const index = parseInt(req.params.index);

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const user = await User.findById(req.user.id);

    if (!user.resumes || !user.resumes[index]) {
      return res.status(404).json({ message: "Resume not found" });
    }

    // ✅ replace resume
    user.resumes[index] = req.file.filename;

    await user.save();

    res.json({
      success: true,
      message: "Resume updated",
      resumes: user.resumes,
    });

  } catch (error) {
    res.status(500).json({ message: "Update failed" });
  }
};

export const deleteResume = async (req, res) => {
  try {
    const index = parseInt(req.params.index);

    const user = await User.findById(req.user.id);

    user.resumes.splice(index, 1);

    await user.save();

    res.json({
      success: true,
      resumes: user.resumes,
    });
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
};

// export const setDefaultResume = async (req, res) => {
//   const { index } = req.params;

//   const user = await User.findById(req.user.id);

//   user.defaultResumeIndex = index;

//   await user.save();

//   res.json({
//     success: true,
//     defaultResumeIndex: index,
//   });
// };