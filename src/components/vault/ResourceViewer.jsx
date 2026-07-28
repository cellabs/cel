"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Terminal,
  Copy,
  Check,
  Download,
  Lock,
  Sparkles,
  ArrowRight,
  Shield,
  Clock,
  User,
  Calendar,
  Bookmark,
  Share2,
  FileCode,
  Tag
} from "lucide-react";

export default function ResourceViewer({ resource, isUserPremium = false }) {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedCommand, setCopiedCommand] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  const isLocked = resource.access === "Premium" && !isUserPremium;

  const handleCopyCode = () => {
    if (resource.codeSnippet) {
      navigator.clipboard.writeText(resource.codeSnippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const handleCopyCommand = () => {
    if (resource.commandToRun) {
      navigator.clipboard.writeText(resource.commandToRun);
      setCopiedCommand(true);
      setTimeout(() => setCopiedCommand(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Resource Card Header */}
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 blur-3xl rounded-full pointer-events-none" />

        <div className="space-y-4 relative z-10">
          {/* Metadata Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              {resource.category}
            </span>
            <span className="px-3 py-1 rounded-lg text-xs font-mono bg-purple-500/10 text-purple-300 border border-purple-500/30">
              {resource.difficulty}
            </span>
            {resource.access === "Premium" ? (
              <span className="flex items-center space-x-1 px-3 py-1 rounded-lg text-xs font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/40">
                <Lock className="w-3 h-3 text-purple-400" />
                <span>PREMIUM VAULT RESOURCE</span>
              </span>
            ) : (
              <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                FREE VAULT RESOURCE
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-100 font-heading tracking-tight leading-tight">
            {resource.title}
          </h1>

          {/* Short Description */}
          <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-4xl">
            {resource.shortDesc}
          </p>

          {/* Metadata Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800 text-xs font-mono text-slate-400">
            <div className="flex flex-wrap items-center gap-4">
              <span className="flex items-center space-x-1.5">
                <User className="w-3.5 h-3.5 text-cyan-400" />
                <span>{resource.author}</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-500" />
                <span>{resource.readingTime}</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <span>{resource.updatedDate}</span>
              </span>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setBookmarked(!bookmarked)}
                className={`p-2 rounded-xl border transition-all ${
                  bookmarked
                    ? "bg-purple-500/20 border-purple-500/40 text-purple-300"
                    : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
                title="Bookmark Resource"
              >
                <Bookmark className="w-4 h-4" />
              </button>

              {isLocked ? (
                <Link
                  href="/pricing"
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-purple-400 hover:opacity-90 transition-all"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Unlock File</span>
                </Link>
              ) : (
                <button
                  onClick={handleCopyCode}
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/20 transition-all"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Download className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? "Copied!" : "Download Script"}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Terminal Command Bar */}
      {resource.commandToRun && (
        <div className="bg-[#0D1117] border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono">
          <div className="flex items-center space-x-3 overflow-hidden min-w-0">
            <Terminal className="w-4 h-4 text-cyan-400 shrink-0" />
            <span className="text-xs text-slate-500 shrink-0">$</span>
            <code className="text-xs text-emerald-400 font-bold truncate">
              {resource.commandToRun}
            </code>
          </div>

          <button
            onClick={handleCopyCommand}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all shrink-0 self-end sm:self-auto"
          >
            {copiedCommand ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span>Copy Command</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Main Content & Code Viewer */}
      <div className="relative bg-[#0D1117] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        {/* Terminal Header */}
        <div className="bg-[#161B22] px-4 py-3 border-b border-slate-800 flex items-center justify-between font-mono text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <FileCode className="w-4 h-4 text-cyan-400" />
            <span className="text-slate-200 font-bold">{resource.filePath}</span>
          </div>

          <div className="flex items-center space-x-3">
            <span className="text-[10px] text-slate-500">UTF-8 Markdown / Shell</span>
            <button
              onClick={handleCopyCode}
              className="hover:text-cyan-400 transition-colors"
              title="Copy code"
            >
              {copiedCode ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 md:p-8 space-y-6 text-slate-200 text-sm leading-relaxed font-sans relative">
          <div className="whitespace-pre-wrap font-mono text-xs md:text-sm text-slate-300 bg-slate-950/60 p-4 rounded-xl border border-slate-900 overflow-x-auto leading-relaxed">
            {resource.fullDescription}
          </div>

          {/* Premium Lock Overlay */}
          {isLocked && (
            <div className="absolute inset-x-0 bottom-0 top-32 bg-gradient-to-t from-[#0D1117] via-[#0D1117]/95 to-transparent backdrop-blur-md flex flex-col items-center justify-center p-6 text-center z-20">
              <div className="w-16 h-16 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(139,92,246,0.3)]">
                <Lock className="w-8 h-8 text-purple-400" />
              </div>

              <h2 className="text-xl md:text-2xl font-extrabold text-slate-100 font-heading mb-2">
                Unlock Complete OffSec Knowledge Vault
              </h2>

              <p className="text-xs md:text-sm text-slate-400 max-w-lg mb-6 leading-relaxed">
                This item is part of our exclusive Premium Vault Collection. Upgrade to CyberForge Vault Pass to inspect full code, private research, and direct script download packages.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <Link
                  href="/pricing"
                  className="flex items-center space-x-2 px-6 py-3 rounded-xl text-sm font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-300 hover:opacity-90 shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all"
                >
                  <Sparkles className="w-4 h-4 fill-current" />
                  <span>Get Vault Pass ($19/mo)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/premium"
                  className="px-5 py-3 rounded-xl text-xs font-mono font-semibold text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 transition-colors"
                >
                  Learn More About Premium
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
