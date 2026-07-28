"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, X, Lock, FileText, Code, Terminal, ArrowRight } from "lucide-react";
import { MOCK_RESOURCES } from "@/data/mockData";

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery("");
      }
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = MOCK_RESOURCES.filter((item) => {
    const q = query.toLowerCase();
    return (
      item.title.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q)) ||
      item.shortDesc.toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-start justify-center p-4 pt-20 animate-in fade-in duration-200">
      <div className="bg-[#111827] border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl space-y-0">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-800 flex items-center space-x-3 bg-[#0D1117]">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search notes, Python/C# scripts, AD CS queries, payloads..."
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-sm focus:outline-none"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Results */}
        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1 divide-y divide-slate-800/50">
          {filtered.length === 0 ? (
            <div className="py-12 text-center text-slate-500 font-mono text-xs">
              No OffSec resources match &quot;{query}&quot;
            </div>
          ) : (
            filtered.map((item) => (
              <Link
                key={item.id}
                href={`/vault/${item.id}`}
                onClick={onClose}
                className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/60 transition-all group"
              >
                <div className="flex items-start space-x-3 min-w-0 pr-2">
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 group-hover:border-cyan-500/40 shrink-0 mt-0.5">
                    {item.type === "script" || item.type === "tool" ? (
                      <Code className="w-4 h-4 text-cyan-400" />
                    ) : item.type === "cheatsheet" ? (
                      <Terminal className="w-4 h-4 text-purple-400" />
                    ) : (
                      <FileText className="w-4 h-4 text-amber-400" />
                    )}
                  </div>

                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center space-x-2">
                      <span className="text-[10px] font-mono text-cyan-400 font-medium">
                        {item.category}
                      </span>
                      {item.access === "Premium" && (
                        <span className="flex items-center space-x-1 text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300">
                          <Lock className="w-2.5 h-2.5" />
                          <span>LOCKED</span>
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300 truncate">
                      {item.title}
                    </h4>
                  </div>
                </div>

                <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-transform shrink-0" />
              </Link>
            ))
          )}
        </div>

        <div className="p-3 bg-[#0D1117] border-t border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500">
          <span>Search 540+ OffSec Vault Items</span>
          <span>Press ESC to exit</span>
        </div>
      </div>
    </div>
  );
}
