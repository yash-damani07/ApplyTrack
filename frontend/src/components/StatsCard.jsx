
import React from "react";

const StatsCard = ({
  title,
  value,
  subtitle,
  icon: Icon,
  color
}) => {
  return (
    <div className="stats-card">
      <div className="stats-card-top">
        <span className="stats-title">{title}</span>

        <div className={`stats-icon ${color}`}>
          <Icon size={21} />
        </div>
      </div>

      <div className="stats-value">
        {value ?? 0}
      </div>

      <p className="stats-subtitle">{subtitle}</p>
    </div>
  );
};

export default StatsCard;
