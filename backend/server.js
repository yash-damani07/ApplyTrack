
import "dotenv/config";
import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

// =====================================
// 1. CORS CONFIGURATION
// =====================================

const frontendUrl =
  process.env.FRONTEND_URL || "http://localhost:5173";

app.use(
  cors({
    origin: frontendUrl,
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
