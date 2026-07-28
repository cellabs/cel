"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GlobalPremiumBanner from "@/components/layout/GlobalPremiumBanner";
import VaultCard from "@/components/vault/VaultCard";
import SearchModal from "@/components/ui/SearchModal";
import { MOCK_USER, MOCK_RESOURCES } from "@/data/mockData";
import {
  Bookmark,
  FolderTree,
  Lock,
  Download,
  Settings,
  User,
  Shield,
  Key,
  CheckCircle2,
  Sparkles
} from "lucide-react";

export default function DashboardPage() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("bookmarks"); // "bookmarks" | "downloads" | "settings"

  const savedResources = MOCK_RESOURCES.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <GlobalPremiumBanner />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Header Banner */}
      <section className="pt-28 pb-12 bg-[#0D1117] border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <img
                src={MOCK_USER.avatar}
                alt={MOCK_USER.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-cyan-400 shadow-[0_0_15px_rgba(0,240,255,0.2)]"
              />
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-xl md:text-2xl font-bold font-heading text-slate-100">
                    {MOCK_USER.name}
                  </h1>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-300 border border-slate-700">
                    Free Tier
                  </span>
                </div>
                <p className="text-xs font-mono text-slate-400 mt-0.5">
                  {MOCK_USER.title}
                </p>
              </div>
            </div>

            <Link
              href="/pricing"
              className="flex items-center space-x-2 px-5 py-2.5 rounded-xl font-bold text-xs text-slate-950 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-300 hover:opacity-90 shadow-[0_0_20px_rgba(0,240,255,0.2)] transition-all"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Upgrade to Vault Pass ($19/mo)</span>
            </Link>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center space-x-2 pt-8 font-mono text-xs">
            <button
              onClick={() => setActiveTab("bookmarks")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
                activeTab === "bookmarks"
                  ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 font-bold"
                  : "bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200"
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span>Saved Research ({MOCK_USER.savedResourcesCount})</span>
            </button>

            <button
              onClick={() => setActiveTab("downloads")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
                activeTab === "downloads"
                  ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 font-bold"
                  : "bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200"
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Downloaded Scripts ({MOCK_USER.downloadsCount})</span>
            </button>

            <button
              onClick={() => setActiveTab("settings")}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
                activeTab === "settings"
                  ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 font-bold"
                  : "bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200"
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Account Settings</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Tab Body */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-8">
        {activeTab === "bookmarks" && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold font-heading text-slate-100">
              Saved OffSec Notes & Scripts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedResources.map((res) => (
                <VaultCard key={res.id} resource={res} />
              ))}
            </div>
          </div>
        )}

        {activeTab === "downloads" && (
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
            <h2 className="text-lg font-bold font-heading text-slate-100">
              Recent Script Downloads & Command History
            </h2>
            <div className="space-y-2 font-mono text-xs">
              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-cyan-400 font-bold">auto_recon_scanner.py</span>
                  <p className="text-[10px] text-slate-500">Downloaded 2 days ago • Masscan + Nmap Pipeline</p>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px]">
                  EXECUTABLE
                </span>
              </div>

              <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-cyan-400 font-bold">suid_privesc_matrix.md</span>
                  <p className="text-[10px] text-slate-500">Downloaded 1 week ago • Linux GTFOBins</p>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px]">
                  MARKDOWN
                </span>
              </div>
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="max-w-xl bg-[#111827] border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
            <h2 className="text-lg font-bold font-heading text-slate-100">
              Vault User Settings
            </h2>
            <div className="space-y-4 text-xs font-mono">
              <div>
                <label className="text-slate-400 block mb-1">DISPLAY NAME</label>
                <input
                  type="text"
                  defaultValue={MOCK_USER.name}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-cyan-500/50"
                />
              </div>

              <div>
                <label className="text-slate-400 block mb-1">EMAIL ADDRESS</label>
                <input
                  type="email"
                  defaultValue={MOCK_USER.email}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-cyan-500/50"
                />
              </div>

              <button className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors">
                Save Preferences
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
