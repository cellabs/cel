"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Command,
  FileText,
  Wrench,
  Code2,
  FolderOpen,
  Users,
  BellRing,
  Settings,
  X,
  ArrowRight,
  Shield,
  Plus
} from "lucide-react";
import { adminVaultResources, adminTools, adminScripts } from "@/data/adminMockData";

export default function CommandPaletteModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const router = useRouter();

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

  const quickActions = [
    { label: "Create New Writeup", href: "/admin/vault/new", icon: Plus, category: "Actions" },
    { label: "Upload New Tool", href: "/admin/tools?action=new", icon: Wrench, category: "Actions" },
    { label: "Add Shell Script", href: "/admin/scripts?action=new", icon: Code2, category: "Actions" },
    { label: "Manage Users & Pro Tier", href: "/admin/users", icon: Users, category: "Actions" },
    { label: "Notifications & Banners", href: "/admin/notifications", icon: BellRing, category: "Actions" },
    { label: "Platform Analytics", href: "/admin/analytics", icon: Shield, category: "Actions" },
  ];

  const filteredVault = adminVaultResources.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredTools = adminTools.filter(
    (item) =>
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  const navigateTo = (href) => {
    router.push(href);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn font-mono">
      <div
        className="w-full max-w-2xl bg-[#111827] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh] divide-y divide-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 flex items-center space-x-3 bg-[#0D1117]">
          <Search className="w-5 h-5 text-cyan-400 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, writeup title, tool name, or page..."
            autoFocus
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-sm focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 text-xs"
          >
            ESC
          </button>
        </div>

        {/* Results Body */}
        <div className="p-3 overflow-y-auto space-y-4 max-h-[60vh]">
          {/* Quick Actions */}
          {!query && (
            <div className="space-y-1">
              <div className="px-3 py-1 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                Quick CMS Actions
              </div>
              {quickActions.map((act, i) => (
                <button
                  key={i}
                  onClick={() => navigateTo(act.href)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-slate-800/80 text-left text-xs text-slate-200 hover:text-cyan-300 transition-colors group"
                >
                  <div className="flex items-center space-x-2.5">
                    <act.icon className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{act.label}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                </button>
              ))}
            </div>
          )}

          {/* Vault Results */}
          {filteredVault.length > 0 && (
            <div className="space-y-1">
              <div className="px-3 py-1 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                Vault Resources ({filteredVault.length})
              </div>
              {filteredVault.map((res) => (
                <button
                  key={res.id}
                  onClick={() => navigateTo(`/admin/vault/${res.id}/edit`)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-slate-800/80 text-left text-xs text-slate-200 transition-colors group"
                >
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <FileText className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="truncate font-semibold text-slate-100 group-hover:text-cyan-300">
                      {res.title}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 shrink-0">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400">
                      {res.category}
                    </span>
                    <span className="text-[10px] font-bold text-cyan-400">Edit →</span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Tools Results */}
          {filteredTools.length > 0 && (
            <div className="space-y-1">
              <div className="px-3 py-1 text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                Tools Arsenal ({filteredTools.length})
              </div>
              {filteredTools.map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => navigateTo(`/admin/tools`)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-slate-800/80 text-left text-xs text-slate-200 transition-colors group"
                >
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <Wrench className="w-4 h-4 text-purple-400 shrink-0" />
                    <span className="truncate font-semibold text-slate-100 group-hover:text-purple-300">
                      {tool.name}
                    </span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/30 text-purple-300">
                    {tool.language}
                  </span>
                </button>
              ))}
            </div>
          )}

          {query && filteredVault.length === 0 && filteredTools.length === 0 && (
            <div className="py-8 text-center text-xs text-slate-500">
              No matching resources found for &quot;{query}&quot;
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 bg-[#0D1117] flex items-center justify-between text-[11px] text-slate-500">
          <span>Navigation Shortcuts: ↑↓ to select, ENTER to navigate</span>
          <span className="text-cyan-400 font-bold">CyberForge Command Palette</span>
        </div>
      </div>
    </div>
  );
}
