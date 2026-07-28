"use client";

import React from "react";

export default function SkillRadar({ skills, className = "" }) {
  // skills = { Networking: 78, "Web App": 85, System: 62, Crypto: 45, "Social Eng": 55, Forensics: 70 }
  const categories = Object.keys(skills || {});
  const values = Object.values(skills || {});
  const total = categories.length;

  if (total === 0) return null;

  const size = 300;
  const center = size / 2;
  const radius = 100;

  // Calculate points on radar
  const getCoordinates = (index, value) => {
    const angle = (Math.PI * 2 / total) * index - Math.PI / 2;
    const r = (value / 100) * radius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  };

  // Generate polygon points for data
  const points = values.map((val, idx) => {
    const { x, y } = getCoordinates(idx, val);
    return `${x},${y}`;
  }).join(" ");

  // Grid levels (20%, 40%, 60%, 80%, 100%)
  const gridLevels = [0.2, 0.4, 0.6, 0.8, 1.0];

  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
        {/* Outer Background Glow */}
        <circle cx={center} cy={center} r={radius} fill="rgba(0, 240, 255, 0.03)" />

        {/* Polygon Grids */}
        {gridLevels.map((level, lIdx) => {
          const gridPoints = categories.map((_, idx) => {
            const { x, y } = getCoordinates(idx, level * 100);
            return `${x},${y}`;
          }).join(" ");

          return (
            <polygon
              key={lIdx}
              points={gridPoints}
              fill="none"
              stroke="#1e293b"
              strokeWidth="1"
              strokeDasharray={lIdx < 4 ? "3,3" : "none"}
            />
          );
        })}

        {/* Spokes from center */}
        {categories.map((_, idx) => {
          const { x, y } = getCoordinates(idx, 100);
          return (
            <line
              key={idx}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke="#1e293b"
              strokeWidth="1"
            />
          );
        })}

        {/* Data Skill Polygon */}
        <polygon
          points={points}
          fill="rgba(0, 240, 255, 0.25)"
          stroke="#00f0ff"
          strokeWidth="2"
          className="transition-all duration-500 hover:fill-cyan-500/35"
        />

        {/* Data Point Dots */}
        {values.map((val, idx) => {
          const { x, y } = getCoordinates(idx, val);
          return (
            <circle
              key={idx}
              cx={x}
              cy={y}
              r="4"
              fill="#00f0ff"
              stroke="#0a0e1a"
              strokeWidth="2"
              className="hover:r-6 transition-all"
            />
          );
        })}

        {/* Labels around chart */}
        {categories.map((cat, idx) => {
          const { x, y } = getCoordinates(idx, 122);
          return (
            <text
              key={idx}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#94a3b8"
              fontSize="11"
              fontWeight="600"
              fontFamily="var(--font-inter), sans-serif"
            >
              {cat} ({values[idx]}%)
            </text>
          );
        })}
      </svg>
    </div>
  );
}
