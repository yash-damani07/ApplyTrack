
import "dotenv/config";
import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

// =====================================
// 1. MIDDLEWARE
// =====================================

app.use(
  cors({
    origin: "http://localhost:5173"
  })
);

app.use(express.json());

// =====================================
// 2. HEALTH CHECK API
// =====================================

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ApplyTrack API is running!"
  });
});

// =====================================
// 3. APPLICATION ROUTES
// =====================================

app.use("/api/applications", applicationRoutes);

// =====================================
// 4. NOT FOUND HANDLER
// =====================================

app.use((req, res, next) => {
  const error = new Error(
    `Route not found: ${req.method} ${req.originalUrl}`
  );

  error.status = 404;
  next(error);
});

// =====================================
// 5. ERROR HANDLING MIDDLEWARE
// Keep this after all routes
// =====================================

app.use(errorMiddleware);

// =====================================
// 6. DATABASE CONNECTION & SERVER START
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
