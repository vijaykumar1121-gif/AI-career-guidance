import React from "react";

export default function ScoreCircle({ score }) {
  const radius = 55; // Smaller radius
  const stroke = 11; // Thinner stroke
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const percent = Math.max(0, Math.min(score, 100));
  const strokeDashoffset = circumference - (percent / 100) * circumference;
  const color = score > 75 ? "#4caf50" : "#f44336";

  return (
    <div style={{
      position: "absolute",
      top: 24,
      right: 32,
      zIndex: 2,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      background: "transparent"
    }}>
      <svg height={radius * 2} width={radius * 2}>
        <circle
          stroke="#e0e0e0"
          fill="none"
          strokeWidth={stroke}
          cx={radius}
          cy={radius}
          r={normalizedRadius}
        />
        <circle
          stroke={color}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{ transition: "stroke-dashoffset 0.6s, stroke 0.3s" }}
        />
        {/* "Overall" label */}
        <text
          x="50%"
          y="34%"
          textAnchor="middle"
          fontSize="1em"
          fill="#bbb"
          fontWeight="500"
        >
          Overall
        </text>
        {/* Score */}
        <text
          x="50%"
          y="62%"
          textAnchor="middle"
          fontSize="2em"
          fill="#fff"
          fontWeight="bold"
        >
          {score}
        </text>
      </svg>
    </div>
  );
}