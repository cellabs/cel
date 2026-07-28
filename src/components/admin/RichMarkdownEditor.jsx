"use client";

import React, { useState, useEffect } from "react";
import {
  Heading1,
  Heading2,
  Bold,
  Italic,
  Code,
  Table,
  Image as ImageIcon,
  AlertTriangle,
  Link as LinkIcon,
  Eye,
  Edit3,
  Columns,
  Save,
  Clock,
  Sparkles,
  CheckCircle2,
  Copy,
  Terminal,
  ExternalLink
} from "lucide-react";

export default function RichMarkdownEditor({
  value,
  onChange,
  onSave,
  status = "Published",
  onStatusChange,
  version = "v1.0",
  onVersionChange
}) {
  const [viewMode, setViewMode] = useState("split"); // write, preview, split
  const [lastSaved, setLastSaved] = useState("Auto-saved 1m ago");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setLastSaved("Auto-saved just now");
    }, 15000);
    return () => clearInterval(timer);
  }, []);

  const insertText = (before, after = "") => {
    const textarea = document.getElementById("admin-editor-textarea");
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = value.substring(start, end);

    const replacement = before + selected + after;
    const newValue = value.substring(0, start) + replacement + value.substring(end);

    onChange(newValue);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + before.length, end + before.length);
    }, 0);
  };

  const toolbarButtons = [
    { label: "H1", icon: Heading1, action: () => insertText("# ") },
    { label: "H2", icon: Heading2, action: () => insertText("## ") },
    { label: "Bold", icon: Bold, action: () => insertText("**", "**") },
    { label: "Italic", icon: Italic, action: () => insertText("*", "*") },
    {
      label: "Code Block",
      icon: Code,
      action: () => insertText("```bash\n# Enter shell command here\n", "\n```"),
    },
    {
      label: "Callout Alert",
      icon: AlertTriangle,
      action: () =>
        insertText(
          "> ⚠️ **Red Team Tip:** Target domain controllers or privileged servers using Rubeus!\n"
        ),
    },
    {
      label: "Table",
      icon: Table,
      action: () =>
        insertText(
          "| Command | Description | Phase |\n|:---|:---|:---|\n| `nmap -sV` | Service version scan | Recon |\n"
        ),
    },
    {
      label: "Image",
      icon: ImageIcon,
      action: () => insertText("![Architecture Diagram](https://picsum.photos/seed/cyber/1200/800)\n"),
    },
    {
      label: "Link",
      icon: LinkIcon,
      action: () => insertText("[CyberForge Documentation](https://cyberforge.org)\n"),
    },
  ];

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl font-mono flex flex-col space-y-0">
      {/* Editor Control Bar */}
      <div className="bg-[#0D1117] p-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Left Toolbar Formatting Icons */}
        <div className="flex items-center space-x-1 overflow-x-auto py-1">
          {toolbarButtons.map((btn, idx) => (
            <button
              key={idx}
              type="button"
              onClick={btn.action}
              className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-400 transition-colors"
              title={btn.label}
            >
              <btn.icon className="w-4 h-4" />
            </button>
          ))}
        </div>

        {/* Right Status Controls */}
        <div className="flex items-center space-x-3 flex-wrap gap-y-2">
          {/* Version Selector */}
          <div className="flex items-center space-x-1.5">
            <span className="text-[10px] text-slate-500 font-bold">VER:</span>
            <select
              value={version}
              onChange={(e) => onVersionChange && onVersionChange(e.target.value)}
              className="bg-[#0A0E1A] border border-slate-800 text-cyan-300 font-bold rounded-lg px-2 py-1 text-xs focus:outline-none"
            >
              <option value="v1.0">v1.0 (Initial)</option>
              <option value="v1.1">v1.1 (Patch)</option>
              <option value="v1.2">v1.2 (Latest)</option>
              <option value="v2.0-draft">v2.0 (Major Draft)</option>
            </select>
          </div>

          {/* Workflow Status Switcher */}
          <div className="flex items-center space-x-1.5">
            <span className="text-[10px] text-slate-500 font-bold">STATUS:</span>
            <select
              value={status}
              onChange={(e) => onStatusChange && onStatusChange(e.target.value)}
              className={`font-bold rounded-lg px-2.5 py-1 text-xs border focus:outline-none ${
                status === "Published"
                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40"
                  : status === "Draft"
                  ? "bg-amber-500/20 text-amber-300 border-amber-500/40"
                  : status === "In Review"
                  ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
                  : "bg-purple-500/20 text-purple-300 border-purple-500/40"
              }`}
            >
              <option value="Draft">Draft 📝</option>
              <option value="In Review">In Review 👁️</option>
              <option value="Scheduled">Scheduled ⏱️</option>
              <option value="Published">Published 🚀</option>
            </select>
          </div>

          {/* View Modes */}
          <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              type="button"
              onClick={() => setViewMode("write")}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                viewMode === "write" ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40" : "text-slate-400"
              }`}
            >
              <Edit3 className="w-3.5 h-3.5 inline mr-1" />
              Write
            </button>
            <button
              type="button"
              onClick={() => setViewMode("split")}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                viewMode === "split" ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40" : "text-slate-400"
              }`}
            >
              <Columns className="w-3.5 h-3.5 inline mr-1" />
              Split
            </button>
            <button
              type="button"
              onClick={() => setViewMode("preview")}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                viewMode === "preview" ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40" : "text-slate-400"
              }`}
            >
              <Eye className="w-3.5 h-3.5 inline mr-1" />
              Preview
            </button>
          </div>

          {/* Save Action */}
          <button
            type="button"
            onClick={onSave}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs transition-colors shadow-[0_0_12px_rgba(0,240,255,0.2)]"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Changes</span>
          </button>
        </div>
      </div>

      {/* Editor Body Panel */}
      <div className="min-h-[420px] bg-[#0A0E1A]">
        {viewMode === "write" && (
          <textarea
            id="admin-editor-textarea"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Write your markdown content here... Supports syntax code blocks, callouts, and tables."
            className="w-full h-[450px] p-4 bg-transparent text-slate-200 font-mono text-xs focus:outline-none resize-y leading-relaxed"
          />
        )}

        {viewMode === "preview" && (
          <div className="p-6 text-xs text-slate-200 space-y-4 max-h-[500px] overflow-y-auto font-sans leading-relaxed">
            <div className="p-2 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-[10px]">
              LIVE PREVIEW MODE
            </div>
            <div className="prose prose-invert max-w-none whitespace-pre-wrap font-mono">
              {value}
            </div>
          </div>
        )}

        {viewMode === "split" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-800 min-h-[450px]">
            <textarea
              id="admin-editor-textarea"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Write your markdown content here..."
              className="w-full h-full p-4 bg-transparent text-slate-200 font-mono text-xs focus:outline-none resize-none leading-relaxed"
            />

            <div className="p-4 text-xs text-slate-300 max-h-[480px] overflow-y-auto space-y-3 font-mono bg-[#0D1117]/60">
              <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                Live Markdown Preview
              </div>
              <pre className="text-slate-200 whitespace-pre-wrap leading-relaxed">
                {value}
              </pre>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Editor Status Bar */}
      <div className="bg-[#0D1117] px-4 py-2 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
        <span className="flex items-center space-x-1.5">
          <Clock className="w-3 h-3 text-cyan-400" />
          <span>{lastSaved}</span>
        </span>
        <div className="flex items-center space-x-4">
          <span>{value.length} Characters</span>
          <span>{value.split(/\s+/).filter(Boolean).length} Words</span>
          <span className="text-cyan-400 font-bold">Markdown Engine Active</span>
        </div>
      </div>
    </div>
  );
}
