import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

// Routes
import authRoutes from "./routes/authRoutes.js";
import institutionRoutes from "./routes/institutionRoutes.js";
import teacherRoutes from "./routes/teacherRoutes.js";
import classRoutes from "./routes/classRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import performanceRoutes from "./routes/performanceroutes.js";
import govReportRoutes from "./routes/govReportRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import aadhaarRoutes from "./routes/aadhaarRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";   // ⭐ ADD THIS

dotenv.config();

const app = express();                  // ⭐ FIRST create app
const PORT = process.env.PORT || 5000;

connectDB();

// middlewares
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:3001",
      "http://localhost:3002",
      "http://localhost:5173",
      "http://localhost:5174"
    ],
    methods: "GET,POST,PUT,DELETE",
    allowedHeaders: "Content-Type,Authorization",
    credentials: true,
  })
);

app.options("*", cors());
app.use(express.json());
app.use(morgan("dev"));

// ⭐ NOW mount routes AFTER app is created
app.use("/api/auth", authRoutes);
app.use("/api/institutions", institutionRoutes);
app.use("/api/teachers", teacherRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/performance", performanceRoutes);
app.use("/api/govreports", govReportRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/aadhaar", aadhaarRoutes);
app.use("/api/ai", aiRoutes);       // ⭐ Your AI engine route

// health route
app.get("/", (req, res) => {
  res.send("Backend running perfectly 🎉");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
