"use client";

import React from "react";

export default function ActivityHeatmap({ className = "" }) {
  // Generate 28 days of activity levels (0: none, 1: low, 2: med, 3: high)
  const days = Array.from({ length: 35 }, (_, i) => {
    const intensity = [0, 1, 2, 3, 2, 1, 3, 0, 2, 3, 3, 1, 0, 2, 3, 1, 2, 3, 2, 1, 3, 0, 1, 2, 3, 2, 1, 3, 3, 2, 1, 0, 2, 3, 2][i % 35];
    return { day: i + 1, intensity };
  });

  const getIntensityColor = (intensity) => {
    switch (intensity) {
      case 3: return "bg-cyan-400 shadow-[0_0_8px_rgba(0,240,255,0.4)]";
      case 2: return "bg-cyan-600/70";
      case 1: return "bg-cyan-900/40 border border-cyan-800/40";
      default: return "bg-slate-800/60 border border-slate-700/30";
    }
  };

  return (
    <div className={`rounded-xl border border-slate-800 bg-slate-900/60 p-4 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-semibold text-slate-200">Activity & Lab Submissions</h4>
        <div className="flex items-center space-x-1.5 text-xs text-slate-400">
          <span>Less</span>
          <span className="w-2.5 h-2.5 rounded-sm bg-slate-800 border border-slate-700/30"></span>
          <span className="w-2.5 h-2.5 rounded-sm bg-cyan-900/40"></span>
          <span className="w-2.5 h-2.5 rounded-sm bg-cyan-600/70"></span>
          <span className="w-2.5 h-2.5 rounded-sm bg-cyan-400"></span>
          <span>More</span>
        </div>
      </div>

      <div className="grid grid-flow-col grid-rows-5 gap-1.5 overflow-x-auto pb-1">
        {days.map((item, idx) => (
          <div
            key={idx}
            title={`Day ${item.day}: ${item.intensity === 0 ? "No activity" : item.intensity * 25 + " XP earned"}`}
            className={`w-3.5 h-3.5 rounded-sm transition-all duration-200 hover:scale-125 cursor-pointer ${getIntensityColor(item.intensity)}`}
          />
        ))}
      </div>

      <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800/60 text-[11px] text-slate-400">
        <span>32 Days Streak (Personal Best)</span>
        <span className="text-cyan-400 font-mono">1,420 Total XP This Month</span>
      </div>
    </div>
  );
}
