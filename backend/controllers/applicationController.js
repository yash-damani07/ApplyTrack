
import mongoose from "mongoose";
import Application from "../models/Application.js";

// ========================================
// GET ALL APPLICATIONS
// ========================================
export const getApplications = async (req, res, next) => {
  try {
    const { search, status } = req.query;

    const filter = {};

    // Only allow known statuses so a crafted query (e.g. ?status[$ne]=)
    // cannot inject operator objects into the MongoDB filter.
    const validStatuses = ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"];

    if (typeof status === "string" && status !== "All" && validStatuses.includes(status)) {
      filter.status = status;
    }

    if (typeof search === "string" && search.trim()) {
      // Cap the term so an oversized regex scan cannot be forced
      const safeSearch = search.trim().slice(0, 100).replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.$or = [
        { company: { $regex: safeSearch, $options: "i" } },
        { role: { $regex: safeSearch, $options: "i" } }
      ];
    }

    const applications = await Application.find(filter)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications
    });
  } catch (error) {
    next(error);
  }
};

// ========================================
// GET SINGLE APPLICATION
// ========================================
export const getApplicationById = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID"
      });
    }

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    res.status(200).json({
      success: true,
      data: application
    });
  } catch (error) {
    next(error);
  }
};

// ========================================
// CREATE APPLICATION
// ========================================
export const createApplication = async (req, res, next) => {
  try {
    const {
      company,
      role,
      status,
      applicationDate,
      interviewDate,
      location,
      salary,
      jobUrl,
      notes
    } = req.body;

    const application = await Application.create({
      company,
      role,
      status,
      applicationDate,
      interviewDate,
      location,
      salary,
      jobUrl,
      notes
    });

    res.status(201).json({
      success: true,
      message: "Application created successfully",
      data: application
    });
  } catch (error) {
    next(error);
  }
};

// ========================================
// UPDATE APPLICATION
// ========================================
export const updateApplication = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID"
      });
    }

    const allowedFields = [
      "company",
      "role",
      "status",
      "applicationDate",
      "interviewDate",
      "location",
      "salary",
      "jobUrl",
      "notes"
    ];

    const updates = {};

    for (const field of allowedFields) {
      if (Object.prototype.hasOwnProperty.call(req.body, field)) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided to update"
      });
    }

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Application updated successfully",
      data: application
    });
  } catch (error) {
    next(error);
  }
};

// ========================================
// DELETE APPLICATION
// ========================================
export const deleteApplication = async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid application ID"
      });
    }

    const application = await Application.findByIdAndDelete(
      req.params.id
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Application deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

// ========================================
// DASHBOARD STATISTICS
// ========================================
export const getApplicationStats = async (req, res, next) => {
  try {
    const [total, groupedStatuses] = await Promise.all([
      Application.countDocuments(),
      Application.aggregate([
        {
          $group: {
            _id: "$status",
            count: { $sum: 1 }
          }
        }
      ])
    ]);

    const byStatus = {
      Applied: 0,
      Shortlisted: 0,
      Interview: 0,
      Selected: 0,
      Rejected: 0
    };

    groupedStatuses.forEach((item) => {
      byStatus[item._id] = item.count;
    });

    res.status(200).json({
      success: true,
      data: {
        total,
        byStatus
      }
    });
  } catch (error) {
    next(error);
  }
};
