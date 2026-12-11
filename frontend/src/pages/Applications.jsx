
import React from "react";
import {
  Search,
  Filter,
  BriefcaseBusiness
} from "lucide-react";

import ApplicationTable from "../components/ApplicationTable";

const Applications = ({
  applications,
  loading,
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  onAdd,
  onEdit,
  onDelete
}) => {
  return (
    <div className="page-content">
      <section className="applications-heading">
        <div>
          <span className="welcome-label">
            JOB SEARCH MANAGEMENT
          </span>

          <h2>All Applications</h2>

          <p>
            Keep track of every company and opportunity you apply to.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={onAdd}
        >
          <BriefcaseBusiness size={17} />
          Add Application
        </button>
      </section>

      <section className="content-panel">
        <div className="application-toolbar">
          <div className="search-box">
            <Search size={18} />

            <input
              type="search"
              placeholder="Search company or job role..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <div className="filter-box">
            <Filter size={17} />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by application status"
            >
              <option value="All">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Interview">Interview</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="loading-state">
            Loading applications...
          </div>
        ) : (
          <ApplicationTable
            applications={applications}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        )}
      </section>
    </div>
  );
};

export default Applications;
