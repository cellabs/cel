"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { MOCK_COURSES } from "@/data/mockData";
import CourseCard from "@/components/courses/CourseCard";

export default function FeaturedCourses({ onOpenPremium }) {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Network", "Web App", "Cloud", "Forensics"];

  const filtered = filter === "All"
    ? MOCK_COURSES
    : MOCK_COURSES.filter((c) => c.category === filter);

  return (
    <section className="py-20 bg-[#070a14] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-semibold text-cyan-400 uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>HANDS-ON CURRICULUM</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 font-heading">
              Trending Courses & Labs
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  filter === cat
                    ? "bg-cyan-500 text-slate-950 shadow-[0_0_12px_rgba(0,240,255,0.3)]"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filtered.slice(0, 6).map((course) => (
            <CourseCard key={course.id} course={course} onOpenPremium={onOpenPremium} />
          ))}
        </div>

        {/* View All Courses Link */}
        <div className="text-center">
          <Link
            href="/courses"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-bold text-slate-200 bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all hover:shadow-[0_0_20px_rgba(0,240,255,0.15)]"
          >
            <span>Explore All 120+ Courses in Learning Hub</span>
            <ArrowRight className="w-4 h-4 text-cyan-400" />
          </Link>
        </div>
      </div>
    </section>
  );
}
