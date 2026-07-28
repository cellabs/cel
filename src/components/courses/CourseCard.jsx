"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, Clock, BookOpen, Lock, Bookmark, ArrowRight } from "lucide-react";
import Badge from "@/components/ui/Badge";

export default function CourseCard({ course, onOpenPremium }) {
  const [isBookmarked, setIsBookmarked] = useState(course.isBookmarked || false);

  const toggleBookmark = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
  };

  const getDifficultyVariant = (diff) => {
    switch (diff?.toLowerCase()) {
      case "beginner": return "beginner";
      case "intermediate": return "intermediate";
      case "advanced": return "advanced";
      case "expert": return "expert";
      default: return "default";
    }
  };

  return (
    <div className="group relative rounded-2xl bg-[#111827] border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,240,255,0.12)] flex flex-col overflow-hidden">
      {/* Thumbnail Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
        <img
          src={course.thumbnail}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-black/30" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <div className="flex items-center space-x-1.5">
            <Badge variant={course.access === "Free" ? "free" : "premium"}>
              {course.access}
            </Badge>
            <Badge variant={getDifficultyVariant(course.difficulty)}>
              {course.difficulty}
            </Badge>
          </div>

          <button
            onClick={toggleBookmark}
            className={`p-1.5 rounded-lg backdrop-blur-md border transition-colors ${
              isBookmarked
                ? "bg-cyan-500/20 text-cyan-400 border-cyan-500/40"
                : "bg-slate-900/60 text-slate-400 border-slate-700/60 hover:text-slate-200"
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? "fill-current" : ""}`} />
          </button>
        </div>

        {/* Premium Lock Overlay */}
        {course.access === "Premium" && (
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity p-4 text-center z-20">
            <div className="p-2.5 rounded-full bg-amber-500/20 border border-amber-500/40 mb-2">
              <Lock className="w-5 h-5 text-amber-400" />
            </div>
            <p className="text-xs font-bold text-slate-100 mb-2">Requires Pro Access</p>
            <button
              onClick={onOpenPremium}
              className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors shadow"
            >
              Unlock Now
            </button>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <Link href={`/courses/${course.id}`} className="block">
            <h4 className="text-base font-bold text-slate-100 font-heading line-clamp-2 group-hover:text-cyan-300 transition-colors mb-2">
              {course.title}
            </h4>
          </Link>
          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
            {course.description}
          </p>
        </div>

        <div>
          {/* Metadata Row */}
          <div className="flex items-center justify-between text-xs text-slate-400 border-t border-slate-800/80 pt-3">
            <div className="flex items-center space-x-3">
              <span className="flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                <span>{course.duration}</span>
              </span>
              <span className="flex items-center space-x-1">
                <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                <span>{course.modulesCount} modules</span>
              </span>
            </div>

            <div className="flex items-center space-x-1 text-amber-400 font-semibold font-mono">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{course.rating}</span>
            </div>
          </div>

          {/* Enrolled Progress Bar */}
          {course.isEnrolled && typeof course.progress === "number" && (
            <div className="mt-3 pt-2 border-t border-slate-800/60">
              <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
                <span>Progress</span>
                <span className="text-cyan-400">{course.progress}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
                  style={{ width: `${course.progress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
