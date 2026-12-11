
import React from "react";
import { Plus, Menu } from "lucide-react";

const Navbar = ({ activePage, onAdd, onMenu }) => {
  const pageTitle =
    activePage === "dashboard" ? "Dashboard" : "My Applications";

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          className="icon-button mobile-menu"
          onClick={onMenu}
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1>{pageTitle}</h1>
          <p className="topbar-date">{today}</p>
        </div>
      </div>

      <div className="topbar-right">
        <div className="topbar-user">
          <div className="user-avatar">Y</div>
          <div className="user-details">
            <strong>My Workspace</strong>
            <span>Job seeker</span>
          </div>
        </div>

        <button
          className="primary-button topbar-add"
          onClick={onAdd}
        >
          <Plus size={18} />
          <span>Add Application</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
