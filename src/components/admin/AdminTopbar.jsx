"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  Bell,
  Command,
  Shield,
  FileText,
  Wrench,
  Code2,
  BellRing,
  User,
  LogOut,
  ChevronDown,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  Clock
} from "lucide-react";

export default function AdminTopbar({ onOpenCommandPalette }) {
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const notifications = [
    {
      id: "n-1",
      title: "New Draft Submitted",
      desc: "Alex submitted 'eBPF Rootkit' for admin review.",
      time: "20m ago",
      type: "review",
    },
    {
      id: "n-2",
      title: "New Premium Subscriber",
      desc: "User marcus.v upgraded to Pro Annual Plan.",
      time: "1h ago",
      type: "revenue",
    },
    {
      id: "n-3",
      title: "System Backup Completed",
      desc: "Full automated database backup created successfully.",
      time: "4h ago",
      type: "system",
    },
  ];

  return (
    <header className="h-16 bg-[#0D1117] border-b border-slate-800/90 px-4 md:px-6 flex items-center justify-between sticky top-0 z-30 font-mono">
      {/* Left: Command Palette Trigger Search */}
      <div className="flex items-center space-x-3 flex-1 max-w-xl">
        <button
          onClick={onOpenCommandPalette}
          className="w-full flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#0A0E1A] border border-slate-800 hover:border-cyan-500/50 text-slate-400 hover:text-slate-200 text-xs transition-all shadow-inner group"
        >
          <div className="flex items-center space-x-2.5">
            <Search className="w-4 h-4 text-slate-500 group-hover:text-cyan-400 transition-colors" />
            <span>Search Vault notes, tools, users, or run commands...</span>
          </div>
          <div className="flex items-center space-x-1 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-400">
            <Command className="w-3 h-3" />
            <span>K</span>
          </div>
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center space-x-3">
        {/* System Status Pill */}
        <div className="hidden lg:flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>OPERATIONAL</span>
        </div>

        {/* Quick Add Menu */}
        <div className="relative">
          <button
            onClick={() => setQuickAddOpen(!quickAddOpen)}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs transition-colors shadow-[0_0_15px_rgba(0,240,255,0.2)]"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span className="hidden sm:inline">Quick Add</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </button>

          {quickAddOpen && (
            <div
              className="absolute right-0 mt-2 w-56 bg-[#111827] border border-slate-800 rounded-xl shadow-2xl p-2 z-50 space-y-1 font-mono text-xs"
              onMouseLeave={() => setQuickAddOpen(false)}
            >
              <div className="px-3 py-1.5 text-[10px] text-slate-500 font-bold tracking-wider">
                CREATE NEW CONTENT
              </div>
              <Link
                href="/admin/vault/new"
                onClick={() => setQuickAddOpen(false)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800 hover:text-cyan-300 transition-colors"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>New Vault Writeup</span>
              </Link>
              <Link
                href="/admin/tools?action=new"
                onClick={() => setQuickAddOpen(false)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800 hover:text-purple-300 transition-colors"
              >
                <Wrench className="w-4 h-4 text-purple-400" />
                <span>Upload New Tool</span>
              </Link>
              <Link
                href="/admin/scripts?action=new"
                onClick={() => setQuickAddOpen(false)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800 hover:text-emerald-300 transition-colors"
              >
                <Code2 className="w-4 h-4 text-emerald-400" />
                <span>Add Shell Script</span>
              </Link>
              <Link
                href="/admin/notifications?action=new"
                onClick={() => setQuickAddOpen(false)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800 hover:text-amber-300 transition-colors"
              >
                <BellRing className="w-4 h-4 text-amber-400" />
                <span>Create Announcement</span>
              </Link>
            </div>
          )}
        </div>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-slate-100 hover:border-slate-700 transition-colors"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-cyan-400" />
          </button>

          {notifOpen && (
            <div
              className="absolute right-0 mt-2 w-80 bg-[#111827] border border-slate-800 rounded-2xl shadow-2xl p-4 z-50 font-mono space-y-3"
              onMouseLeave={() => setNotifOpen(false)}
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs">
                <span className="font-bold text-slate-100">System Activity Alerts</span>
                <span className="text-[10px] text-cyan-400 font-bold">3 New</span>
              </div>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-2.5 rounded-xl bg-[#0A0E1A] border border-slate-800/80 hover:border-slate-700 text-xs space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-200">{n.title}</span>
                      <span className="text-[10px] text-slate-500">{n.time}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-sans leading-snug">{n.desc}</p>
                  </div>
                ))}
              </div>

              <Link
                href="/admin/notifications"
                onClick={() => setNotifOpen(false)}
                className="block text-center text-xs text-cyan-400 hover:underline pt-1 font-bold"
              >
                View Notification Center →
              </Link>
            </div>
          )}
        </div>

        {/* Admin Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center space-x-2.5 p-1.5 pl-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center font-extrabold text-slate-950 text-xs">
              SH
            </div>
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-bold text-slate-100 leading-none">Shubham</span>
              <span className="text-[10px] text-cyan-400 leading-tight">Chief Admin</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {userMenuOpen && (
            <div
              className="absolute right-0 mt-2 w-52 bg-[#111827] border border-slate-800 rounded-xl shadow-2xl p-2 z-50 font-mono text-xs space-y-1"
              onMouseLeave={() => setUserMenuOpen(false)}
            >
              <div className="px-3 py-2 border-b border-slate-800">
                <p className="font-bold text-slate-100">shubham@cyberforge.org</p>
                <p className="text-[10px] text-slate-400">Super Administrator</p>
              </div>

              <Link
                href="/admin/settings"
                onClick={() => setUserMenuOpen(false)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800 hover:text-cyan-300 transition-colors"
              >
                <User className="w-4 h-4 text-cyan-400" />
                <span>Admin Profile</span>
              </Link>
              <Link
                href="/"
                target="_blank"
                onClick={() => setUserMenuOpen(false)}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg text-slate-200 hover:bg-slate-800 hover:text-emerald-300 transition-colors"
              >
                <ExternalLink className="w-4 h-4 text-emerald-400" />
                <span>Go to Public App</span>
              </Link>
              <div className="pt-1 border-t border-slate-800">
                <button
                  onClick={() => {
                    setUserMenuOpen(false);
                    alert("Logged out of Admin Session");
                  }}
                  className="w-full flex items-center space-x-2 px-3 py-2 rounded-lg text-red-400 hover:bg-red-500/10 transition-colors text-left font-bold"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Exit Session</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
