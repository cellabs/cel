"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Code,
  Lock,
  Sparkles,
  ArrowRight,
  Clock,
  Terminal,
  Shield,
  Copy,
  Check,
  ExternalLink
} from "lucide-react";

export default function VaultCard({ resource, viewMode = "grid" }) {
  const [copied, setCopied] = useState(false);
  const isPremium = resource.access === "Premium";

  const handleCopy = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const text = resource.codeSnippet || resource.commandToRun || resource.shortDesc;
    if (text) {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getDifficultyColor = (diff) => {
    switch (diff) {
      case "Beginner":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
      case "Intermediate":
        return "bg-cyan-500/10 text-cyan-400 border-cyan-500/30";
      case "Advanced":
        return "bg-purple-500/10 text-purple-400 border-purple-500/30";
      case "Red Team":
        return "bg-red-500/10 text-red-400 border-red-500/30";
      default:
        return "bg-slate-800 text-slate-300 border-slate-700";
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case "script":
      case "tool":
        return <Code className="w-4 h-4 text-cyan-400" />;
      case "cheatsheet":
        return <Terminal className="w-4 h-4 text-purple-400" />;
      case "payload":
      case "wordlist":
        return <Shield className="w-4 h-4 text-emerald-400" />;
      default:
        return <FileText className="w-4 h-4 text-amber-400" />;
    }
  };

  if (viewMode === "list") {
    return (
      <div className="group relative bg-[#111827]/90 hover:bg-[#162032] border border-slate-800 hover:border-cyan-500/40 rounded-xl p-4 transition-all duration-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-lg hover:shadow-[0_0_20px_rgba(0,240,255,0.06)]">
        <div className="flex items-start space-x-3.5 min-w-0 flex-1">
          <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 group-hover:border-cyan-500/30 shrink-0 mt-0.5">
            {getTypeIcon(resource.type)}
          </div>

          <div className="min-w-0 space-y-1.5 flex-1">
            {/* Header badges */}
            <div className="flex items-center space-x-2 flex-wrap gap-y-1 text-xs font-mono">
              <span className="text-cyan-400 font-semibold">
                {resource.category}
              </span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-500 font-mono text-[11px]">
                {resource.filePath}
              </span>
              <span className="text-slate-600">•</span>
              <span className={`text-[10px] px-2 py-0.5 rounded border ${getDifficultyColor(resource.difficulty)}`}>
                {resource.difficulty}
              </span>
              {isPremium ? (
                <span className="flex items-center space-x-1 text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40">
                  <Lock className="w-2.5 h-2.5" />
                  <span>PREMIUM</span>
                </span>
              ) : (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                  FREE
                </span>
              )}
            </div>

            {/* Title & Description */}
            <Link href={`/vault/${resource.id}`} className="block">
              <h3 className="text-base font-bold text-slate-100 group-hover:text-cyan-400 transition-colors truncate">
                {resource.title}
              </h3>
            </Link>

            <p className="text-xs text-slate-400 line-clamp-1 font-sans">
              {resource.shortDesc}
            </p>

            {/* Tags preview */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {resource.tags.slice(0, 4).map((tag, i) => (
                <span
                  key={i}
                  className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800"
                >
                  #{tag}
                </span>
              ))}
              {resource.tags.length > 4 && (
                <span className="text-[10px] font-mono text-slate-500">
                  +{resource.tags.length - 4}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-3 shrink-0 self-end lg:self-center">
          <div className="text-right hidden sm:block font-mono text-[11px] text-slate-500">
            <div>{resource.readingTime}</div>
            <div>{resource.updatedDate}</div>
          </div>

          {(resource.codeSnippet || resource.commandToRun) && (
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-mono bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:border-slate-700 transition-colors"
              title="Copy snippet/command"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400 font-bold">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Snippet</span>
                </>
              )}
            </button>
          )}

          <Link
            href={`/vault/${resource.id}`}
            className="flex items-center space-x-1 px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 group-hover:bg-cyan-500/10 text-slate-200 group-hover:text-cyan-400 border border-slate-800 group-hover:border-cyan-500/30 transition-all"
          >
            <span>Inspect</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative bg-[#111827]/90 hover:bg-[#162032] border border-slate-800/90 hover:border-cyan-500/40 rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between shadow-xl hover:shadow-[0_0_25px_rgba(0,240,255,0.08)]">
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 group-hover:border-cyan-500/30">
              {getTypeIcon(resource.type)}
            </div>
            <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${getDifficultyColor(resource.difficulty)}`}>
              {resource.difficulty}
            </span>
          </div>

          {isPremium ? (
            <span className="flex items-center space-x-1 text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-purple-300 border border-purple-500/40 shadow-[0_0_10px_rgba(139,92,246,0.2)]">
              <Lock className="w-3 h-3 text-purple-400" />
              <span>PREMIUM</span>
            </span>
          ) : (
            <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              FREE
            </span>
          )}
        </div>

        {/* Category */}
        <div className="text-[11px] font-mono text-cyan-400 font-medium mb-1">
          {resource.category}
        </div>

        {/* Title */}
        <Link href={`/vault/${resource.id}`}>
          <h3 className="text-base font-bold text-slate-100 group-hover:text-cyan-400 transition-colors line-clamp-2 mb-2 leading-snug">
            {resource.title}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 mb-4">
          {resource.shortDesc}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {resource.tags.slice(0, 3).map((tag, i) => (
            <span
              key={i}
              className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900 text-slate-400 border border-slate-800"
            >
              #{tag}
            </span>
          ))}
          {resource.tags.length > 3 && (
            <span className="px-1.5 py-0.5 text-[10px] font-mono text-slate-500">
              +{resource.tags.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Footer info & CTA */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500 font-mono">
        <div className="flex items-center space-x-1">
          <Clock className="w-3 h-3 text-slate-500" />
          <span>{resource.readingTime}</span>
        </div>

        <Link
          href={`/vault/${resource.id}`}
          className="flex items-center space-x-1 text-slate-200 group-hover:text-cyan-400 font-semibold transition-colors"
        >
          <span>{isPremium ? "Preview" : "Open Note"}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
