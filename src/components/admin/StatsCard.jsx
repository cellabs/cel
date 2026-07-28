"use client";

import React from "react";
import { TrendingUp, TrendingDown } from "lucide-react";

export default function StatsCard({ title, value, change, changeType = "positive", icon: Icon, badge, color = "cyan" }) {
  const getColorStyles = () => {
    switch (color) {
      case "cyan":
        return {
          iconBg: "bg-cyan-500/10 border-cyan-500/30 text-cyan-400",
          glow: "shadow-[0_0_20px_rgba(0,240,255,0.06)]",
        };
      case "purple":
        return {
          iconBg: "bg-purple-500/10 border-purple-500/30 text-purple-400",
          glow: "shadow-[0_0_20px_rgba(139,92,246,0.06)]",
        };
      case "emerald":
        return {
          iconBg: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
          glow: "shadow-[0_0_20px_rgba(16,185,129,0.06)]",
        };
      case "amber":
        return {
          iconBg: "bg-amber-500/10 border-amber-500/30 text-amber-400",
          glow: "shadow-[0_0_20px_rgba(245,158,11,0.06)]",
        };
      default:
        return {
          iconBg: "bg-slate-800 border-slate-700 text-slate-300",
          glow: "",
        };
    }
  };

  const styles = getColorStyles();

  return (
    <div className={`bg-[#111827] border border-slate-800 rounded-2xl p-5 shadow-xl font-mono space-y-3 transition-all hover:border-slate-700 ${styles.glow}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          {title}
        </span>
        {Icon && (
          <div className={`p-2 rounded-xl border ${styles.iconBg}`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="flex items-baseline justify-between">
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-100 font-heading tracking-tight">
          {value}
        </h2>

        {badge && (
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800">
            {badge}
          </span>
        )}
      </div>

      {change && (
        <div className="flex items-center space-x-1.5 text-xs">
          {changeType === "positive" ? (
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
          ) : (
            <TrendingDown className="w-3.5 h-3.5 text-red-400" />
          )}
          <span
            className={
              changeType === "positive" ? "text-emerald-400 font-bold" : "text-red-400 font-bold"
            }
          >
            {change}
          </span>
          <span className="text-slate-500 text-[11px]">vs last month</span>
        </div>
      )}
    </div>
  );
}
