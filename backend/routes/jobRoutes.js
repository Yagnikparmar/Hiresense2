import express from "express";
import {
  createJob,
  listAdminJobs,
  listJobs,
  toggleJobStatus,
  getLocations
} from "../controllers/jobController.js";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", listJobs);
router.get("/admin/list", protect, requireAdmin, listAdminJobs);
router.post("/", protect, requireAdmin, createJob);
router.patch("/:id/status", protect, requireAdmin, toggleJobStatus);
router.get("/locations", getLocations);

export default router;
