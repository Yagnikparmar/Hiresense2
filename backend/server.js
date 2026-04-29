import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import initializeFirebaseAdmin from "./config/firebase.js";
import routes from "./routes/index.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import resumeRoutes from "./routes/resumeRoutes.js";

dotenv.config();

await connectDB();
initializeFirebaseAdmin();

const app = express();

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);

app.use("/api/dashboard", dashboardRoutes);

app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.status(200).json({ status: "OK", message: "HireSense API is running" });
});

app.use("/api", applicationRoutes);
app.use("/api", routes);
app.use("/api", jobRoutes);
app.use("/api", contactRoutes);
app.use("/api", resumeRoutes);

app.use("/uploads", express.static("uploads"));

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal server error";
  res.status(statusCode).json({ success: false, message });
});

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});