"use client";

import React, { useState } from "react";
import {
  Settings,
  Download,
  Upload,
  Shield,
  Save,
  Database,
  Check,
  Lock,
  Globe
} from "lucide-react";

export default function SettingsPage() {
  const [siteName, setSiteName] = useState("CyberForge");
  const [tagline, setTagline] = useState("Ethical Hacking & Red Teaming Learning Platform");
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleExportJSON = () => {
    const data = {
      platform: "CyberForge CMS",
      version: "2.4",
      exportedAt: new Date().toISOString(),
      status: "Verified Backup",
    };
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(data, null, 2))}`;
    const link = document.createElement("a");
    link.href = jsonString;
    link.download = "cyberforge_cms_backup.json";
    link.click();
  };

  return (
    <div className="space-y-6 font-mono pb-12">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-100 font-heading">
          CMS & Platform Settings
        </h1>
        <p className="text-xs text-slate-400">
          Global platform configurations, OffSec visual theme settings, and full data export/backup utilities.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: General Settings */}
        <div className="lg:col-span-2 space-y-6">
          <form onSubmit={handleSave} className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              General Identity & Branding
            </h2>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">Site Title</label>
              <input
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-100 rounded-xl px-3.5 py-2 text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">Tagline</label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-200 rounded-xl px-3.5 py-2 text-xs focus:outline-none"
              />
            </div>

            <div className="pt-2 flex items-center justify-between p-3 rounded-xl bg-[#0A0E1A] border border-slate-800">
              <div>
                <div className="text-xs font-bold text-slate-200">Maintenance Mode</div>
                <p className="text-[11px] text-slate-500 font-sans">
                  Temporarily lock the public interface for system upgrades.
                </p>
              </div>
              <input
                type="checkbox"
                checked={maintenanceMode}
                onChange={(e) => setMaintenanceMode(e.target.checked)}
                className="rounded border-slate-800 bg-slate-900 text-cyan-500 focus:ring-0"
              />
            </div>

            <div className="pt-2 flex items-center justify-end">
              <button
                type="submit"
                className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-xs transition-colors"
              >
                {saved ? <Check className="w-4 h-4 text-slate-950" /> : <Save className="w-4 h-4" />}
                <span>{saved ? "Saved Settings!" : "Save Settings"}</span>
              </button>
            </div>
          </form>
        </div>

        {/* Right 1 Col: Backup & Export */}
        <div className="space-y-6">
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center space-x-1.5">
              <Database className="w-4 h-4 text-cyan-400" />
              <span>Bulk Backup & Export</span>
            </h2>

            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              Export all Vault markdown writeups, tool definitions, shell scripts, and categories into a clean JSON/Markdown archive.
            </p>

            <button
              onClick={handleExportJSON}
              className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-cyan-300 text-xs font-bold transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Export Full CMS JSON Backup</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
