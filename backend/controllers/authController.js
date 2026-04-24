import User from "../models/User.js";
import crypto from "crypto";
import { firebaseAuth } from "../config/firebase.js";
import { generateToken } from "../utils/jwt.js";
import { sendEmail } from "../utils/sendEmail.js";

import nodemailer from 'nodemailer';

const emailRegex = /^\S+@\S+\.\S+$/;
const phoneRegex = /^[0-9]{10}$/;

const normalizeUserResponse = (userDocument) => {
  const user = userDocument.toObject ? userDocument.toObject() : userDocument;
  delete user.password;
  delete user.resetPasswordToken;
  delete user.resetPasswordExpire;
  return user;
};

export const signup = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body;

    const normalizedEmail = String(email || "")
      .trim()
      .toLowerCase();
    const trimmedName = String(name || "").trim();
    const trimmedPhone = String(phone || "").trim();

    if (!trimmedName || !normalizedEmail || !trimmedPhone || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, phone and password are required",
      });
    }

    if (!emailRegex.test(normalizedEmail)) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide a valid email" });
    }

    if (!phoneRegex.test(trimmedPhone)) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Please provide a valid 10-digit phone number",
        });
    }

    if (String(password).length < 6) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Password must be at least 6 characters",
        });
    }

    const userExists = await User.findOne({ email: normalizedEmail });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const user = await User.create({
      name: trimmedName,
      email: normalizedEmail,
      phone: trimmedPhone,
      password,
      role: "candidate",
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: normalizeUserResponse(user),
      token,
    });
  } catch (error) {
    console.error(`Signup Error: ${error.message}`);
    res.status(500).json({
      success: false,
      message: "Server error during signup",
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password, rememberMe } = req.body;
    const normalizedEmail = String(email || "")
      .trim()
      .toLowerCase();

    if (!normalizedEmail || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }
    const user = await User.findOne({ email: normalizedEmail }).select(
      "+password",
    );

    
    // console.log(user);
    // console.log("Entered password:", password);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Account is deactivated",
      });
    }

    const token = generateToken(user._id, rememberMe);

    res.json({
      success: true,
      message: "Login successful",
      user: normalizeUserResponse(user),
      token,
    });
  } catch (error) {
    console.error(`Login Error: ${error.message}`);
    res.status(500).json({
      success: false,
      message: "Server error during login",
    });
  }
};


  export const forgotPassword = async (req, res) => {
    try {
      const { email } = req.body;
      const normalizedEmail = String(email || "").trim().toLowerCase();

      const user = await User.findOne({ email: normalizedEmail });

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User not found",
        });
      }

      // 🔴 Handle Google users
      if (user.googleId && !user.password) {
        return res.status(400).json({
          success: false,
          message: "Use Google login",
        });
      }

      const resetToken = user.getResetPasswordToken();
      await user.save({ validateBeforeSave: false });

      const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

      const message = `
        <h3>Password Reset Request</h3>
        <p>Click below to reset your password:</p>
        <a href="${resetUrl}" target="_blank">Reset Password</a>
      `;

      await sendEmail({
        email: user.email,
        subject: "Password Reset",
        message,
      });

      res.json({
        success: true,
        message: "Reset link sent to email",
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: "Email could not be sent",
      });
    }
  };

export const resetPassword = async (req, res) => {
  try {
    const { password, confirmPassword } = req.body;
    const resetToken = req.params.token;

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

    const resetPasswordToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    const user = await User.findOne({
      resetPasswordToken,
      resetPasswordExpire: { $gt: Date.now() },
    });
    
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired token",
      });
    }

    user.password = password; // hashed in model
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    res.json({
      success: true,
      message: "Password reset successful",
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const googleLogin = async (req, res) => {
  try {
    const { idToken, name, email, uid, photoURL } = req.body;
    const normalizedEmail = email?.toLowerCase();

    if (!idToken || !normalizedEmail) {
      return res.status(400).json({
        success: false,
        message: "ID token and email are required",
      });
    }

    if (!emailRegex.test(normalizedEmail)) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide a valid email" });
    }

    let firebase;
    try {
      firebase = firebaseAuth();
    } catch {
      return res.status(500).json({
        success: false,
        message:
          "Firebase is not properly configured. Check backend environment configuration.",
      });
    }

    let decodedToken;
    try {
      decodedToken = await firebase.verifyIdToken(idToken);
    } catch (tokenError) {
      return res.status(401).json({
        success: false,
        message: `Invalid or expired Firebase token: ${tokenError.message}`,
      });
    }

    if ((decodedToken.email || "").toLowerCase() !== normalizedEmail) {
      return res.status(400).json({
        success: false,
        message: "Token email mismatch",
      });
    }

    const isAdminLogin = req.body.adminLogin === true;
    const allowedAdminEmails = process.env.ADMIN_EMAILS
      ? process.env.ADMIN_EMAILS.split(",")
          .map((item) => item.trim().toLowerCase())
          .filter(Boolean)
      : [];
    const isAllowedAdminEmail = allowedAdminEmails.includes(normalizedEmail);

    let user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      if (isAdminLogin && !isAllowedAdminEmail) {
        return res.status(403).json({
          success: false,
          message: "Admin Google login is not allowed for this email.",
        });
      }

      user = await User.create({
        name: name || decodedToken.name,
        email: normalizedEmail,
        phone: "",
        role: isAdminLogin && isAllowedAdminEmail ? "admin" : "candidate",
        googleId: uid,
        avatar: photoURL,
      });
    } else {
      if (isAdminLogin && user.role !== "admin") {
        if (!isAllowedAdminEmail) {
          return res.status(403).json({
            success: false,
            message: "Admin Google login is not allowed for this email.",
          });
        }
        user.role = "admin";
      }

      user.googleId = uid;
      if (photoURL) user.avatar = photoURL;
      if (name && !user.name) user.name = name;
      await user.save();
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Account is deactivated",
      });
    }

    const token = generateToken(user._id);

    res.json({
      success: true,
      message: "Google login successful",
      user: normalizeUserResponse(user),
      token,
    });
  } catch (error) {
    console.error(`Google Login Error: ${error.message || error}`);
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Google login failed due to duplicate account data",
      });
    }
    res.status(500).json({
      success: false,
      message: error.message || "Server error during Google login",
    });
  }
};

export const adminSignup = async (req, res) => {
  try {
    const { name, email, phone, password, adminKey } = req.body;
    const normalizedEmail = String(email || "")
      .trim()
      .toLowerCase();
    const trimmedName = String(name || "").trim();
    const trimmedPhone = String(phone || "").trim();

    if (adminKey !== process.env.ADMIN_SECRET_KEY) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin key. Unauthorized access.",
      });
    }

    if (!trimmedName || !normalizedEmail || !trimmedPhone || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, phone and password are required",
      });
    }

    if (!emailRegex.test(normalizedEmail)) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide a valid email" });
    }

    if (!phoneRegex.test(trimmedPhone)) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Please provide a valid 10-digit phone number",
        });
    }

    if (String(password).length < 6) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Password must be at least 6 characters",
        });
    }

    const userExists = await User.findOne({ email: normalizedEmail });
    if (userExists) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const user = await User.create({
      name: trimmedName,
      email: normalizedEmail,
      phone: trimmedPhone,
      password,
      role: "admin",
    });

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: "Admin registered successfully",
      user: normalizeUserResponse(user),
      token,
    });
  } catch (error) {
    console.error(`Admin Signup Error: ${error.message}`);
    res.status(500).json({
      success: false,
      message: "Server error during admin signup",
    });
  }
};
