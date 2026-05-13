import React from "react";

const GoalPieChart = ({ percent }) => {
  const safePercent = percent <= 0 ? 1 : percent;

  return (
    <div style={{ textAlign: "center", padding: "30px" }}>
      <svg width="200" height="200" viewBox="0 0 36 36">
        <path
          d="M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831
             a 15.9155 15.9155 0 0 1 0 -31.831"
          fill="none"
          stroke="#2a2a2a"
          strokeWidth="3"
        />
        <path
          d="M18 2.0845
             a 15.9155 15.9155 0 0 1 0 31.831"
          fill="none"
          stroke="#36d1dc"
          strokeWidth="3"
          strokeDasharray={`${safePercent}, 100`}
        />
        <text
          x="18"
          y="20.35"
          fill="white"
          fontSize="6"
          textAnchor="middle"
        >
          {safePercent}%
        </text>
      </svg>

      <p style={{ color: "white", marginTop: "10px" }}>
        Weekly Steps Completion
      </p>
    </div>
  );
};

export default GoalPieChart;
