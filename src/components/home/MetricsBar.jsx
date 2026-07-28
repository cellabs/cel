import React from "react";
import { BookOpen, Video, Users, Map } from "lucide-react";

export default function MetricsBar() {
  const metrics = [
    { label: "Level-Based Courses", value: "120+", icon: BookOpen, accent: "text-cyan-400" },
    { label: "Video Walkthroughs", value: "500+", icon: Video, accent: "text-purple-400" },
    { label: "Active Cyber Learners", value: "50K+", icon: Users, accent: "text-emerald-400" },
    { label: "Structured Roadmaps", value: "15", icon: Map, accent: "text-amber-400" },
  ];

  return (
    <section className="bg-[#111827] border-y border-slate-800 py-8 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {metrics.map((m, idx) => {
            const Icon = m.icon;
            return (
              <div key={idx} className="flex flex-col items-center text-center p-4 rounded-xl bg-slate-900/40 border border-slate-800/60 hover:border-slate-700 transition-all">
                <Icon className={`w-6 h-6 mb-2 ${m.accent}`} />
                <span className="text-3xl md:text-4xl font-extrabold text-slate-100 font-heading tracking-tight">
                  {m.value}
                </span>
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider mt-1">
                  {m.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
