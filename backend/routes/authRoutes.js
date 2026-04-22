import express from "express";
import {
  signup,
  login,
  forgotPassword,
  resetPassword,
  googleLogin,
  adminSignup,
} from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/admin-signup", adminSignup);
router.post("/login", login);
router.post("/google-login", googleLogin);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

export default router;
