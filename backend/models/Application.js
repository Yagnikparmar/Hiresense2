import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  job: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Job"
    },
  status: {
    type: String,
    enum: ["applied", "reviewed", "selected", "rejected"],
    default: "applied"
  }
}, { timestamps: true });

export default mongoose.model("Application", applicationSchema);

