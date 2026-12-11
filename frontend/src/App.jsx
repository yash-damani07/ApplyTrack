
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState
} from "react";

import {
  getApplications,
  getApplicationStats,
  createApplication,
  updateApplication,
  deleteApplication
} from "./services/applicationService";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import ApplicationForm from "./components/ApplicationForm";

import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    byStatus: {
      Applied: 0,
      Shortlisted: 0,
      Interview: 0,
      Selected: 0,
      Rejected: 0
    }
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingApplication, setEditingApplication] =
    useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // Fetch applications and dashboard statistics
  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [applicationData, statsData] = await Promise.all([
        getApplications(),
        getApplicationStats()
      ]);

      setApplications(applicationData);
      setStats(statsData);
    } catch (err) {
      console.error("Error loading ApplyTrack data:", err);

      setError(
        err.response?.data?.message ||
        "Unable to load data. Please check your backend connection."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Search and filter applications
  const filteredApplications = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return applications.filter((application) => {
      const matchesSearch =
        !query ||
        application.company?.toLowerCase().includes(query) ||
        application.role?.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" ||
        application.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [applications, searchTerm, statusFilter]);

  // Open new application form
  const openCreateForm = () => {
    setEditingApplication(null);
    setModalOpen(true);
  };

  // Open edit application form
  const openEditForm = (application) => {
    setEditingApplication(application);
    setModalOpen(true);
  };

  // Create or update an application
  const handleSaveApplication = async (formData) => {
    if (editingApplication) {
      await updateApplication(
        editingApplication._id,
        formData
      );

      setNotice("Application updated successfully!");
    } else {
      await createApplication(formData);

      setNotice("Application added successfully!");
    }

    setModalOpen(false);
    setEditingApplication(null);

    await loadData();
  };

  // Delete application
  const handleDeleteApplication = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      await deleteApplication(id);

      setNotice("Application deleted successfully!");

      await loadData();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete application."
      );
    }
  };

  // Navigate between pages
  const handleNavigate = (page) => {
    setActivePage(page);
    setError("");
  };

  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="app-layout">

      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <main className="main-area">

        <Navbar
          activePage={activePage}
          onAdd={openCreateForm}
          onMenu={() => setMobileOpen(true)}
        />

        {notice && (
          <div className="success-banner">
            <span>{notice}</span>

            <button
              onClick={() => setNotice("")}
              aria-label="Dismiss notification"
            >
              ×
            </button>
          </div>
        )}

        {error && (
          <div className="error-banner" role="alert">
            {error}
            <button
              onClick={() => setError("")}
              aria-label="Dismiss error"
            >
              ×
            </button>
          </div>
        )}

        {activePage === "dashboard" ? (
          <Dashboard
            applications={applications}
            stats={stats}
            loading={loading}
            onAdd={openCreateForm}
            onEdit={openEditForm}
            onDelete={handleDeleteApplication}
            onViewAll={() => setActivePage("applications")}
          />
        ) : (
          <Applications
            applications={filteredApplications}
            loading={loading}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            onAdd={openCreateForm}
            onEdit={openEditForm}
            onDelete={handleDeleteApplication}
          />
        )}

      </main>

      {modalOpen && (
        <ApplicationForm
          key={editingApplication?._id || "new-application"}
          application={editingApplication}
          onSubmit={handleSaveApplication}
          onClose={() => {
            setModalOpen(false);
            setEditingApplication(null);
          }}
        />
      )}

    </div>
  );
}

export default App;
