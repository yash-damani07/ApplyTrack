
import React from "react";
import {
  BriefcaseBusiness,
  LayoutDashboard,
  ClipboardList,
  X,
  Code2
} from "lucide-react";

const Sidebar = ({ activePage, onNavigate, mobileOpen, onClose }) => {
  const navigation = [
    {
      name: "Dashboard",
      id: "dashboard",
      icon: LayoutDashboard
    },
    {
      name: "Applications",
      id: "applications",
      icon: ClipboardList
    }
  ];

  return (
    <>
      {mobileOpen && (
        <div className="sidebar-backdrop" onClick={onClose} />
      )}

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <BriefcaseBusiness size={23} />
          </div>

          <div>
            <h2>ApplyTrack</h2>
            <span>Career workspace</span>
          </div>

          <button
            className="mobile-close icon-button"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-section-label">
          WORKSPACE
        </div>

        <nav className="sidebar-navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className={`nav-item ${
                  activePage === item.id ? "nav-item-active" : ""
                }`}
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
              >
                <Icon size={19} />
                <span>{item.name}</span>

                {item.id === "applications" && (
                  <span className="nav-arrow">›</span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <div className="tip-icon">
              <Code2 size={18} />
            </div>

            <p>Stay organised.</p>
            <span>
              Keep every opportunity in one place and never miss an update.
            </span>
          </div>

          <div className="sidebar-version">
            ApplyTrack <span>v1.0.0</span>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
