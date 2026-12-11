
import React from "react";
import {
  Pencil,
  Trash2,
  ExternalLink,
  BriefcaseBusiness
} from "lucide-react";

const formatDate = (date) => {
  if (!date) return "—";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) return "—";

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  });
};

const ApplicationTable = ({
  applications,
  onEdit,
  onDelete
}) => {
  if (!applications || applications.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <BriefcaseBusiness size={30} />
        </div>

        <h3>No applications found</h3>

        <p>
          Add your first job application to start tracking your progress.
        </p>
      </div>
    );
  }

  return (
    <div className="table-scroll">
      <table className="applications-table">
        <thead>
          <tr>
            <th>COMPANY & ROLE</th>
            <th>APPLICATION DATE</th>
            <th>LOCATION</th>
            <th>STATUS</th>
            <th>SALARY</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {applications.map((application) => (
            <tr key={application._id}>
              <td>
                <div className="company-cell">
                  <div className="company-avatar">
                    {(application.company || "?")
                      .charAt(0)
                      .toUpperCase()}
                  </div>

                  <div className="company-info">
                    <strong>{application.company}</strong>
                    <span>{application.role}</span>
                  </div>
                </div>
              </td>

              <td>{formatDate(application.applicationDate)}</td>

              <td>
                {application.location || "Not specified"}
              </td>

              <td>
                <span
                  className={`status-badge status-${(
                    application.status || "Applied"
                  ).toLowerCase()}`}
                >
                  {application.status}
                </span>
              </td>

              <td>
                {application.salary !== null &&
                application.salary !== undefined &&
                application.salary !== ""
                  ? `₹${Number(application.salary).toLocaleString("en-IN")}`
                  : "—"}
              </td>

              <td>
                <div className="table-actions">
                  {application.jobUrl && (
                    <a
                      href={application.jobUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="table-action"
                      title="Open job posting"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}

                  <button
                    className="table-action"
                    onClick={() => onEdit(application)}
                    title="Edit application"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    className="table-action delete-action"
                    onClick={() => onDelete(application._id)}
                    title="Delete application"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicationTable;
