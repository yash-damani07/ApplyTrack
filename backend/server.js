
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

// Load .env from the backend folder itself, so the server behaves the
// same whether it is started from the repo root or from backend/.
const backendDir = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(backendDir, ".env") });

const app = express();

// =====================================
// 1. CORS CONFIGURATION
// =====================================

// FRONTEND_URL may hold one origin or a comma-separated list.
const allowedOrigins = new Set(
  (process.env.FRONTEND_URL || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean)
);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser clients (curl, health checks) with no Origin,
      // and the Vite dev server on its default ports.
      if (!origin) {
        return callback(null, true);
      }

      if (
        allowedOrigins.has(origin) ||
        /^http:\/\/(localhost|127\.0\.0\.1):517\d$/.test(origin)
      ) {
        return callback(null, true);
      }

      const corsError = new Error("Origin not allowed by CORS");
      corsError.status = 403;
      return callback(corsError);
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"]
  })
);

// =====================================
// 2. JSON BODY PARSER
// =====================================

app.use(express.json({ limit: "1mb" }));

// =====================================
// 3. HEALTH CHECK API
// =====================================

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ApplyTrack API is running!"
  });
});

// =====================================
// 4. APPLICATION ROUTES
// =====================================

app.use("/api/applications", applicationRoutes);

// =====================================
// 5. NOT FOUND HANDLER
// =====================================

app.use((req, res, next) => {
  const error = new Error(
    `Route not found: ${req.method} ${req.originalUrl}`
  );

  error.status = 404;
  next(error);
});

// =====================================
// 6. ERROR HANDLING MIDDLEWARE
// Keep this after all routes
// =====================================

app.use(errorMiddleware);

// =====================================
// 7. DATABASE CONNECTION & SERVER START
// =====================================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`ApplyTrack server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
