import express from "express";
import { getAllUsers } from "../controllers/adminController.js";
import { protect, requireAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/users", protect, requireAdmin, getAllUsers);

export default router;
