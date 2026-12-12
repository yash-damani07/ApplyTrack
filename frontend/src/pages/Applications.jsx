
import React from "react";
import {
  Search,
  Filter,
  BriefcaseBusiness,
  SearchX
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
  onDelete,
  isDeleting
}) => {
  // True when the toolbar filters/search are narrowing the list.
  // Used to show a "nothing matches" state instead of "add your first application".
  const isFiltered =
    searchTerm.trim() !== "" || statusFilter !== "All";

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
  };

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
        ) : applications.length === 0 && isFiltered ? (
          <div className="empty-state">
            <div className="empty-icon">
              <SearchX size={30} />
            </div>

            <h3>No applications match your search</h3>

            <p>
              Try a different company name, job role or status.
            </p>

            <button
              className="secondary-button"
              onClick={clearFilters}
              style={{ marginTop: "14px" }}
            >
              Clear search &amp; filters
            </button>
          </div>
        ) : (
          <ApplicationTable
            applications={applications}
            onEdit={onEdit}
            onDelete={onDelete}
            isDeleting={isDeleting}
          />
        )}
      </section>
    </div>
  );
};

export default Applications;
