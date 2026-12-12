
import React, { useEffect, useState } from "react";
import { X, Save } from "lucide-react";

import { getApiErrorMessage } from "../services/applicationService";

const getDateValue = (date) => {
  if (!date) return "";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "";

  return parsed.toISOString().split("T")[0];
};

const getInitialForm = (application) => ({
  company: application?.company || "",
  role: application?.role || "",
  status: application?.status || "Applied",
  applicationDate:
    getDateValue(application?.applicationDate) ||
    new Date().toISOString().split("T")[0],
  interviewDate: getDateValue(application?.interviewDate),
  location: application?.location || "",
  salary:
    application?.salary === null ||
    application?.salary === undefined
      ? ""
      : String(application.salary),
  jobUrl: application?.jobUrl || "",
  notes: application?.notes || ""
});

const ApplicationForm = ({
  application,
  onSubmit,
  onClose
}) => {
  const [formData, setFormData] = useState(() =>
    getInitialForm(application)
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setFormData(getInitialForm(application));
    setError("");
  }, [application]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    // Validate company name
    if (!formData.company.trim()) {
      setError("Company name is required.");
      return;
    }

    // Validate job role
    if (!formData.role.trim()) {
      setError("Job role is required.");
      return;
    }

    // Field limits mirror the Mongoose schema (see backend/models/Application.js)
    if (formData.company.trim().length > 100) {
      setError("Company name cannot exceed 100 characters.");
      return;
    }

    if (formData.role.trim().length > 100) {
      setError("Job role cannot exceed 100 characters.");
      return;
    }

    if (formData.location.trim().length > 100) {
      setError("Location cannot exceed 100 characters.");
      return;
    }

    if (formData.jobUrl.trim().length > 500) {
      setError("Job URL cannot exceed 500 characters.");
      return;
    }

    if (formData.notes.length > 1000) {
      setError("Notes cannot exceed 1000 characters.");
      return;
    }

    // Validate optional job URL (must be http/https when provided)
    if (formData.jobUrl.trim()) {
      let isValidUrl = false;

      try {
        const url = new URL(formData.jobUrl.trim());
        isValidUrl = url.protocol === "http:" || url.protocol === "https:";
      } catch {
        isValidUrl = false;
      }

      if (!isValidUrl) {
        setError("Please enter a valid job posting URL (starting with http:// or https://).");
        return;
      }
    }

    // Validate application date
    if (
      !formData.applicationDate ||
      Number.isNaN(
        new Date(`${formData.applicationDate}T00:00:00`).getTime()
      )
    ) {
      setError("Please provide a valid application date.");
      return;
    }

    // Validate optional interview date
    if (
      formData.interviewDate &&
      Number.isNaN(
        new Date(`${formData.interviewDate}T00:00:00`).getTime()
      )
    ) {
      setError("Please provide a valid interview date.");
      return;
    }

    // Validate salary
    if (
      formData.salary !== "" &&
      (!Number.isFinite(Number(formData.salary)) ||
        Number(formData.salary) < 0)
    ) {
      setError("Please enter a valid non-negative salary.");
      return;
    }

    const payload = {
      ...formData,
      company: formData.company.trim(),
      role: formData.role.trim(),
      location: formData.location.trim(),
      salary:
        formData.salary === "" ? null : Number(formData.salary),
      interviewDate: formData.interviewDate || null,
      jobUrl: formData.jobUrl.trim(),
      notes: formData.notes.trim()
    };

    try {
      setSaving(true);
      await onSubmit(payload);
    } catch (err) {
      setError(
        getApiErrorMessage(err, "Unable to save application. Please try again.")
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) {
          onClose();
        }
      }}
    >
      <div
        className="application-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-form-title"
      >
        <div className="modal-header">
          <div>
            <span className="modal-eyebrow">
              APPLICATION DETAILS
            </span>

            <h2 id="application-form-title">
              {application
                ? "Edit Application"
                : "Add New Application"}
            </h2>

            <p>
              Keep your job search information updated.
            </p>
          </div>

          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close form"
          >
            <X size={21} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">

            <div className="form-group">
              <label htmlFor="company">Company Name *</label>
              <input
                id="company"
                name="company"
                type="text"
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g. Google"
                maxLength={100}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="role">Job Role *</label>
              <input
                id="role"
                name="role"
                type="text"
                value={formData.role}
                onChange={handleChange}
                placeholder="e.g. Software Developer Intern"
                maxLength={100}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="status">Application Status</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Applied">Applied</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Interview">Interview</option>
                <option value="Selected">Selected</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="applicationDate">
                Application Date *
              </label>
              <input
                id="applicationDate"
                name="applicationDate"
                type="date"
                value={formData.applicationDate}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="interviewDate">
                Interview Date
              </label>
              <input
                id="interviewDate"
                name="interviewDate"
                type="date"
                value={formData.interviewDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="location">Job Location</label>
              <input
                id="location"
                name="location"
                type="text"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Bangalore / Remote"
                maxLength={100}
              />
            </div>

            <div className="form-group">
              <label htmlFor="salary">Salary / Stipend (₹)</label>
              <input
                id="salary"
                name="salary"
                type="number"
                min="0"
                step="1"
                value={formData.salary}
                onChange={handleChange}
                placeholder="e.g. 15000"
              />
            </div>

            <div className="form-group">
              <label htmlFor="jobUrl">Job Posting URL</label>
              <input
                id="jobUrl"
                name="jobUrl"
                type="url"
                value={formData.jobUrl}
                onChange={handleChange}
                placeholder="https://example.com/job"
                maxLength={500}
              />
            </div>

            <div className="form-group form-group-full">
              <label htmlFor="notes">Notes</label>
              <textarea
                id="notes"
                name="notes"
                rows="4"
                value={formData.notes}
                onChange={handleChange}
                maxLength={1000}
                placeholder="Add interview details, follow-up reminders or other notes..."
              />
            </div>

          </div>

          {error && (
            <div className="form-error" role="alert">
              {error}
            </div>
          )}

          <div className="modal-footer">
            <button
              type="button"
              className="secondary-button"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={saving}
            >
              <Save size={17} />
              {saving
                ? "Saving..."
                : application
                  ? "Save Changes"
                  : "Add Application"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplicationForm;
