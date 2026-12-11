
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

// Dashboard statistics - keep this before /:id
router.get("/stats", getApplicationStats);

// Get all applications
router.get("/", getApplications);

// Get one application
router.get("/:id", getApplicationById);

// Create application
router.post("/", createApplication);

// Update application
router.put("/:id", updateApplication);

// Delete application
router.delete("/:id", deleteApplication);

export default router;
