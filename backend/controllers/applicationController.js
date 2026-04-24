import Application from "../models/Application.js"; 

export const applyJob = async (req, res) => {
  try {
    const userId = req.user.id;
    const { jobId } = req.body;
    console.log(jobId);
    
    const alreadyApplied = await Application.findOne({
      user: userId,
      job: jobId
    });
    console.log("USER:", userId);
    console.log("JOB:", jobId);
    if (alreadyApplied) {
      return res.status(400).json({ message: "Already applied" });
    }

    const application = await Application.create({
      user: userId,
      job: jobId
    });

    res.json({ success: true, application });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      user: req.user.id,
    });

    res.json(applications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};