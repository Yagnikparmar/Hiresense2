import express from "express";
import { uploadResume, updateResume, deleteResume, setDefaultResume} from "../controllers/resumeController.js";
import { protect } from "../middleware/authMiddleware.js";
import { upload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/resume/upload", protect, upload.single("resume"), uploadResume);

router.put(
  "/resume/update/:index",
  protect,
  upload.single("resume"),
  updateResume
);

router.delete("/resume/:index", protect, deleteResume);

// router.put("/resume/default/:index", protect, setDefaultResume);
export default router;

