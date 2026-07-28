"use client";

import React from "react";
import Link from "next/link";
import StatsCard from "@/components/admin/StatsCard";
import {
  adminStats,
  adminActivityLog,
  adminVaultResources,
  adminTools
} from "@/data/adminMockData";
import {
  FileText,
  Wrench,
  Users,
  DollarSign,
  Download,
  Clock,
  Plus,
  ArrowRight,
  TrendingUp,
  Shield,
  FileCode2,
  AlertCircle,
  Eye,
  Edit3,
  CheckCircle2,
  Sparkles
} from "lucide-react";

export default function AdminDashboardPage() {
  const pendingDrafts = adminVaultResources.filter((r) => r.status === "Draft" || r.status === "In Review");
  const popularResources = [...adminVaultResources].sort((a, b) => b.views - a.views).slice(0, 3);

  return (
    <div className="space-y-6 font-mono">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-cyan-500/10 to-transparent pointer-events-none" />

        <div className="space-y-1 z-10">
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-bold text-[10px] border border-cyan-500/30">
              CYBERFORGE CMS v2.4
            </span>
            <span className="text-xs text-slate-400">Welcome back, Shubham</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-100 font-heading tracking-tight">
            OffSec Control Center
          </h1>
          <p className="text-xs text-slate-400 max-w-xl font-sans">
            Manage your knowledge vault, tools arsenal, scripts, subcategories, user memberships, and scheduled content releases in real time.
          </p>
        </div>

        <div className="flex items-center space-x-3 z-10">
          <Link
            href="/admin/vault/new"
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-xs transition-all shadow-[0_0_20px_rgba(0,240,255,0.2)]"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Create New Writeup</span>
          </Link>
          <Link
            href="/admin/tools?action=new"
            className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 text-xs transition-colors"
          >
            <Wrench className="w-4 h-4 text-purple-400" />
            <span>Upload Tool</span>
          </Link>
        </div>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Vault Notes"
          value={adminStats.totalVaultResources}
          change="+12 this week"
          changeType="positive"
          icon={FileText}
          badge={`${adminStats.publishedResources} Published`}
          color="cyan"
        />
        <StatsCard
          title="Active Users"
          value={adminStats.activeUsers.toLocaleString()}
          change="+8.4%"
          changeType="positive"
          icon={Users}
          badge={`${adminStats.premiumUsers.toLocaleString()} Pro`}
          color="purple"
        />
        <StatsCard
          title="Monthly Revenue"
          value={adminStats.monthlyRevenue}
          change={adminStats.revenueGrowth}
          changeType="positive"
          icon={DollarSign}
          badge={`Conv: ${adminStats.conversionRate}`}
          color="emerald"
        />
        <StatsCard
          title="Total Tool Downloads"
          value={adminStats.totalDownloads.toLocaleString()}
          change="+2,400"
          changeType="positive"
          icon={Download}
          badge="42 Tools"
          color="amber"
        />
      </div>

      {/* Grid Layout: Activity & Pending Drafts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Activity Log & Popular Resources */}
        <div className="lg:col-span-2 space-y-6">
          {/* Pending Drafts & In-Review items */}
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <h2 className="text-sm font-bold text-slate-100">
                  Pending Drafts & Review Queue ({pendingDrafts.length})
                </h2>
              </div>
              <Link
                href="/admin/vault?status=Draft"
                className="text-xs text-cyan-400 hover:underline flex items-center space-x-1"
              >
                <span>View All Drafts</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {pendingDrafts.map((draft) => (
                <div
                  key={draft.id}
                  className="p-3.5 rounded-xl bg-[#0A0E1A] border border-slate-800/80 hover:border-slate-700 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-slate-200 hover:text-cyan-300">
                        {draft.title}
                      </span>
                      <span
                        className={`text-[9px] px-2 py-0.5 rounded font-bold ${
                          draft.status === "Draft"
                            ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                            : "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                        }`}
                      >
                        {draft.status}
                      </span>
                    </div>
                    <p className="text-slate-400 text-[11px] font-sans line-clamp-1">
                      {draft.shortDesc}
                    </p>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0">
                    <Link
                      href={`/admin/vault/${draft.id}/edit`}
                      className="px-3 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 font-bold text-[11px] flex items-center space-x-1"
                    >
                      <Edit3 className="w-3 h-3" />
                      <span>Edit & Publish</span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Resources List */}
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-cyan-400" />
                <h2 className="text-sm font-bold text-slate-100">Top Performing Writeups</h2>
              </div>
              <Link href="/admin/vault" className="text-xs text-cyan-400 hover:underline">
                View Vault
              </Link>
            </div>

            <div className="space-y-3">
              {popularResources.map((res) => (
                <div
                  key={res.id}
                  className="p-3.5 rounded-xl bg-[#0A0E1A] border border-slate-800/80 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-slate-100">{res.title}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                        {res.category}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-[11px] text-slate-400">
                      <span className="flex items-center space-x-1">
                        <Eye className="w-3 h-3 text-cyan-400" />
                        <span>{res.views.toLocaleString()} views</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Download className="w-3 h-3 text-emerald-400" />
                        <span>{res.downloads.toLocaleString()} downloads</span>
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/admin/vault/${res.id}/edit`}
                    className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-cyan-300"
                  >
                    <Edit3 className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Col: Activity Audit Log */}
        <div className="space-y-6">
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-purple-400" />
                <h2 className="text-sm font-bold text-slate-100">Audit & Activity Log</h2>
              </div>
            </div>

            <div className="space-y-3">
              {adminActivityLog.map((log) => (
                <div
                  key={log.id}
                  className="p-3 rounded-xl bg-[#0A0E1A] border border-slate-800/80 text-xs space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-cyan-400">{log.user}</span>
                    <span className="text-[10px] text-slate-500">{log.time}</span>
                  </div>
                  <p className="text-slate-300 text-[11px] font-sans leading-snug">{log.action}</p>
                  <div className="text-[10px] text-slate-500 font-mono">
                    Target: <span className="text-slate-400">{log.target}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Maintenance Control Box */}
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-3">
            <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wider">
              System Operations
            </h3>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-300">Maintenance Mode</span>
                <span className="text-[10px] font-bold text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                  DISABLED
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-sans">
                Site is currently live and operating under optimal load.
              </p>
            </div>

            <Link
              href="/admin/notifications"
              className="block text-center py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-bold transition-colors"
            >
              System Announcements →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
