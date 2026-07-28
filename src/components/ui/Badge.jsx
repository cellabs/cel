import React from "react";

export default function Badge({ children, variant = "default", className = "" }) {
  const base = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-200";

  const variants = {
    default: "bg-slate-800 text-slate-300 border border-slate-700",
    primary: "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 shadow-[0_0_10px_rgba(0,240,255,0.15)]",
    secondary: "bg-purple-500/10 text-purple-400 border border-purple-500/30",
    free: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30",
    premium: "bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-300 border border-amber-500/40 shadow-[0_0_12px_rgba(245,158,11,0.2)]",
    beginner: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30",
    intermediate: "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30",
    advanced: "bg-purple-500/10 text-purple-400 border border-purple-500/30",
    expert: "bg-red-500/10 text-red-400 border border-red-500/30",
    danger: "bg-red-500/10 text-red-400 border border-red-500/30",
    warning: "bg-amber-500/10 text-amber-400 border border-amber-500/30",
  };

  const selected = variants[variant] || variants.default;

  return (
    <span className={`${base} ${selected} ${className}`}>
      {children}
    </span>
  );
}
