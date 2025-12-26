import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import connectDB from "./config/db.js";

// route imports (correct paths)
import aadhaarRoutes from "./routes/aadhaarRoutes.js";
import auditRoutes from "./routes/auditRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import classRoutes from "./routes/classRoutes.js";
import govReportRoutes from "./routes/govReportRoutes.js";
import institutionRoutes from "./routes/institutionRoutes.js";
import performanceRoutes from "./routes/performanceroutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import teacherRoutes from "./routes/teacherRoutes.js";

// middleware imports
import { protect } from "./middleware/auth.js";
import { authorizeRoles } from "./middleware/roleMiddleware.js";
import errorHandler from "./middleware/errorHandler.js";


const app = express();

// connect DB
connectDB();

// global middlewares
app.use(helmet());
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "http://localhost:3000",
  methods: ["GET","POST","PUT","DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type","Authorization"]
}));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

// mount routes
app.use("/api/aadhaar", aadhaarRoutes);
app.use("/api/audit", auditRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/classes", classRoutes);
app.use("/api/govreports", govReportRoutes);
app.use("/api/institutions", institutionRoutes);
app.use("/api/performance", performanceRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/teachers", teacherRoutes);

// health check
app.get("/", (req, res) => res.json({ ok: true }));

// error handler (must always be last)
app.use(errorHandler);

export default app;

