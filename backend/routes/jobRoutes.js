import express from "express";
import {
  createJob,
  listAdminJobs,
  listJobs,
  toggleJobStatus,
} from "../controllers/jobController.js";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", listJobs);
router.get("/admin/list", protect, requireAdmin, listAdminJobs);
router.post("/", protect, requireAdmin, createJob);
router.patch("/:id/status", protect, requireAdmin, toggleJobStatus);

export default router;
