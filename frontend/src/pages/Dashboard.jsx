
import React from "react";
import {
  BriefcaseBusiness,
  Send,
  CalendarDays,
  Trophy,
  ArrowUpRight
} from "lucide-react";

import StatsCard from "../components/StatsCard";
import ApplicationTable from "../components/ApplicationTable";

const Dashboard = ({
  applications,
  stats,
  loading,
  onAdd,
  onEdit,
  onDelete,
  onViewAll,
  isDeleting
}) => {
  const status = stats?.byStatus || {};

  const statCards = [
    {
      title: "Total Applications",
      value: stats?.total || 0,
      subtitle: "All tracked opportunities",
      icon: BriefcaseBusiness,
      color: "icon-purple"
    },
    {
      title: "Applications Sent",
      value: status.Applied || 0,
      subtitle: "Waiting for a response",
      icon: Send,
      color: "icon-blue"
    },
    {
      title: "Interviews",
      value: status.Interview || 0,
      subtitle: "Interview stage",
      icon: CalendarDays,
      color: "icon-orange"
    },
    {
      title: "Selected",
      value: status.Selected || 0,
      subtitle: "Successful applications",
      icon: Trophy,
      color: "icon-green"
    }
  ];

  return (
    <div className="page-content">
      <section className="welcome-banner">
        <div>
          <span className="welcome-label">
            YOUR CAREER OVERVIEW
          </span>

          <h2>Keep moving towards your next opportunity.</h2>

          <p>
            Track your applications, manage interviews and stay on top
            of your job search.
          </p>
        </div>

        <button
          className="banner-button"
          onClick={onAdd}
        >
          <BriefcaseBusiness size={18} />
          Track a Job
        </button>
      </section>

      <section className="stats-grid">
        {statCards.map((card) => (
          <StatsCard
            key={card.title}
            {...card}
          />
        ))}
      </section>

      <section className="content-panel">
        <div className="panel-header">
          <div>
            <h3>Recent Applications</h3>
            <p>
              Your 5 most recent applications. Statistics above include all{" "}
              {stats?.total || 0} tracked applications.
            </p>
          </div>

          <button
            className="text-button"
            onClick={onViewAll}
          >
            View all <ArrowUpRight size={16} />
          </button>
        </div>

        {loading ? (
          <div className="loading-state">
            Loading applications...
          </div>
        ) : (
          <ApplicationTable
            applications={applications.slice(0, 5)}
            onEdit={onEdit}
            onDelete={onDelete}
            isDeleting={isDeleting}
          />
        )}
      </section>

      <section className="status-overview">
        <div className="panel-header">
          <div>
            <h3>Application Status Overview</h3>
            <p>Understand where your opportunities stand.</p>
          </div>
        </div>

        <div className="status-summary-grid">
          {[
            ["Applied", status.Applied || 0],
            ["Shortlisted", status.Shortlisted || 0],
            ["Interview", status.Interview || 0],
            ["Selected", status.Selected || 0],
            ["Rejected", status.Rejected || 0]
          ].map(([name, count]) => (
            <div className="status-summary-item" key={name}>
              <span>{name}</span>
              <strong>{count}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
