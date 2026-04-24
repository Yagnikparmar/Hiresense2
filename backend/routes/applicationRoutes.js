import express from "express";
import { applyJob, getMyApplications } from "../controllers/applicationController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/apply", protect, applyJob);
router.get("/applications/me", protect, getMyApplications);

export default router;