"use client";

import React, { useState } from "react";
import DataTable from "@/components/admin/DataTable";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { adminTools } from "@/data/adminMockData";
import {
  Wrench,
  Plus,
  Edit3,
  Trash2,
  ExternalLink,
  Code2,
  Download,
  Star,
  Lock,
  X
} from "lucide-react";

export default function ToolsManagementPage() {
  const [tools, setTools] = useState(adminTools);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTool, setEditingTool] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Reconnaissance");
  const [language, setLanguage] = useState("Python");
  const [version, setVersion] = useState("v1.0.0");
  const [access, setAccess] = useState("Free");
  const [repoUrl, setRepoUrl] = useState("");
  const [description, setDescription] = useState("");
  const [installation, setInstallation] = useState("");
  const [usage, setUsage] = useState("");

  const handleOpenNew = () => {
    setEditingTool(null);
    setName("");
    setCategory("Reconnaissance");
    setLanguage("Python");
    setVersion("v1.0.0");
    setAccess("Free");
    setRepoUrl("");
    setDescription("");
    setInstallation("");
    setUsage("");
    setModalOpen(true);
  };

  const handleOpenEdit = (tool) => {
    setEditingTool(tool);
    setName(tool.name);
    setCategory(tool.category);
    setLanguage(tool.language);
    setVersion(tool.version);
    setAccess(tool.access);
    setRepoUrl(tool.repoUrl || "");
    setDescription(tool.description || "");
    setInstallation(tool.installation || "");
    setUsage(tool.usage || "");
    setModalOpen(true);
  };

  const handleSaveTool = (e) => {
    e.preventDefault();
    if (editingTool) {
      setTools((prev) =>
        prev.map((t) =>
          t.id === editingTool.id
            ? { ...t, name, category, language, version, access, repoUrl, description, installation, usage }
            : t
        )
      );
    } else {
      const newTool = {
        id: `tool-${Date.now()}`,
        name,
        slug: name.toLowerCase().replace(/\s+/g, "-"),
        category,
        language,
        os: ["Linux", "macOS"],
        version,
        access,
        status: "Published",
        stars: 0,
        downloads: 0,
        repoUrl,
        description,
        installation,
        usage,
        dependencies: ["python3"],
        tags: [language.toLowerCase(), category.toLowerCase()],
      };
      setTools((prev) => [newTool, ...prev]);
    }
    setModalOpen(false);
  };

  const handleDelete = () => {
    if (deleteId) {
      setTools((prev) => prev.filter((t) => t.id !== deleteId));
      setDeleteId(null);
    }
  };

  const columns = [
    {
      header: "Tool Name & Ver",
      accessor: "name",
      cell: (row) => (
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-100 hover:text-cyan-300">{row.name}</span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-400">
              {row.version}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 font-sans line-clamp-1">{row.description}</p>
        </div>
      ),
    },
    {
      header: "Category",
      accessor: "category",
      cell: (row) => (
        <span className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 font-mono text-xs">
          {row.category}
        </span>
      ),
    },
    {
      header: "Language",
      accessor: "language",
      cell: (row) => (
        <span className="px-2.5 py-0.5 rounded font-mono text-xs font-bold bg-purple-500/10 text-purple-300 border border-purple-500/30">
          {row.language}
        </span>
      ),
    },
    {
      header: "Access",
      accessor: "access",
      cell: (row) => (
        <span
          className={`flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] font-bold ${
            row.access === "Premium"
              ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
              : "bg-slate-800 text-slate-300"
          }`}
        >
          {row.access === "Premium" && <Lock className="w-3 h-3 text-purple-400" />}
          <span>{row.access}</span>
        </span>
      ),
    },
    {
      header: "Downloads & Stars",
      accessor: "downloads",
      cell: (row) => (
        <div className="text-[11px] font-mono text-slate-400 space-y-0.5">
          <div>⬇️ {row.downloads.toLocaleString()}</div>
          <div>⭐ {row.stars.toLocaleString()}</div>
        </div>
      ),
    },
    {
      header: "Actions",
      accessor: "actions",
      sortable: false,
      cell: (row) => (
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleOpenEdit(row)}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-300"
            title="Edit Tool"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => {
              setDeleteId(row.id);
              setConfirmOpen(true);
            }}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-red-500/50 text-slate-400 hover:text-red-400"
            title="Delete Tool"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 font-mono">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100 font-heading">
            Tools Arsenal CMS
          </h1>
          <p className="text-xs text-slate-400">
            Upload, update, and categorize offensive tools written in Go, Rust, Python, and C/C++.
          </p>
        </div>

        <button
          onClick={handleOpenNew}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 font-extrabold text-xs transition-colors shadow-[0_0_15px_rgba(139,92,246,0.2)]"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Upload New Tool</span>
        </button>
      </div>

      <DataTable
        columns={columns}
        data={tools}
        searchKey="name"
        searchPlaceholder="Search tools by name, language, category..."
      />

      {/* Tool Modal Drawer */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn font-mono">
          <div className="w-full max-w-xl bg-[#111827] border border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100">
                {editingTool ? `Edit Tool: ${editingTool.name}` : "Upload New OffSec Tool"}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-500 hover:text-slate-300">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveTool} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-200">Tool Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. ForgeRecon-Go"
                    className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-100 rounded-xl px-3 py-2 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-200">Language</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-100 rounded-xl px-3 py-2 focus:outline-none"
                  >
                    <option value="Python">Python</option>
                    <option value="Go">Go</option>
                    <option value="Rust">Rust</option>
                    <option value="Bash">Bash</option>
                    <option value="PowerShell">PowerShell</option>
                    <option value="C/C++">C/C++</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-200">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-100 rounded-xl px-3 py-2 focus:outline-none"
                  >
                    <option value="Reconnaissance">Reconnaissance</option>
                    <option value="Active Directory">Active Directory</option>
                    <option value="Post Exploitation">Post Exploitation</option>
                    <option value="Web Security">Web Security</option>
                    <option value="Reverse Engineering">Reverse Engineering</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-200">Access Tier</label>
                  <select
                    value={access}
                    onChange={(e) => setAccess(e.target.value)}
                    className="w-full bg-[#0A0E1A] border border-slate-800 text-purple-300 font-bold rounded-xl px-3 py-2 focus:outline-none"
                  >
                    <option value="Free">Free</option>
                    <option value="Premium">Premium Pro 👑</option>
                    <option value="Exclusive">Exclusive VIP 🔒</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-200">GitHub Repository URL</label>
                <input
                  type="text"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  placeholder="https://github.com/cyberforge/tool-name"
                  className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-100 rounded-xl px-3 py-2 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-200">Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tool overview and capability description..."
                  className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-100 rounded-xl p-3 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-200">Installation Command</label>
                <input
                  type="text"
                  value={installation}
                  onChange={(e) => setInstallation(e.target.value)}
                  placeholder="e.g. go install github.com/..."
                  className="w-full bg-[#0A0E1A] border border-slate-800 text-cyan-300 rounded-xl px-3 py-2 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-slate-100 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-purple-500 hover:bg-purple-400 text-slate-950 font-bold"
                >
                  Save Tool
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
        title="Delete OffSec Tool"
        message="Are you sure you want to delete this tool?"
      />
    </div>
  );
}
