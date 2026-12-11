
import express from "express";

import {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  deleteApplication,
  getApplicationStats
} from "../controllers/applicationController.js";

const router = express.Router();

// Dashboard statistics
router.get("/stats", getApplicationStats);

// Application CRUD routes
router.get("/", getApplications);
router.get("/:id", getApplicationById);
router.post("/", createApplication);
router.put("/:id", updateApplication);
router.delete("/:id", deleteApplication);

export default router;
