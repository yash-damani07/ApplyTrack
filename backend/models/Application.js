
import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, "Company name is required"],
      trim: true,
      maxlength: [100, "Company name cannot exceed 100 characters"]
    },

    role: {
      type: String,
      required: [true, "Job role is required"],
      trim: true,
      maxlength: [100, "Job role cannot exceed 100 characters"]
    },

    status: {
      type: String,
      enum: [
        "Applied",
        "Shortlisted",
        "Interview",
        "Selected",
        "Rejected"
      ],
      default: "Applied"
    },

    applicationDate: {
      type: Date,
      default: Date.now
    },

    interviewDate: {
      type: Date,
      default: null
    },

    location: {
      type: String,
      trim: true,
      maxlength: [100, "Location cannot exceed 100 characters"],
      default: ""
    },

    salary: {
      type: Number,
      min: [0, "Salary cannot be negative"],
      default: null
    },

    jobUrl: {
      type: String,
      trim: true,
      maxlength: [500, "Job URL cannot exceed 500 characters"],
      validate: {
        validator: (value) => {
          if (!value) return true;

          try {
            const url = new URL(value);
            // http allowed (job boards often redirect through it),
            // but never credentials embedded in the URL
            return (
              (url.protocol === "http:" || url.protocol === "https:") &&
              !url.username &&
              !url.password
            );
          } catch {
            return false;
          }
        },
        message: "Job URL must be a valid http or https URL"
      },
      default: ""
    },

    notes: {
      type: String,
      trim: true,
      maxlength: [1000, "Notes cannot exceed 1000 characters"],
      default: ""
    }
  },
  {
    timestamps: true
  }
);

const Application = mongoose.model(
  "Application",
  applicationSchema
);

export default Application;
