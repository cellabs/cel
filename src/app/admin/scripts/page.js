"use client";

import React, { useState } from "react";
import DataTable from "@/components/admin/DataTable";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { adminScripts } from "@/data/adminMockData";
import {
  Code2,
  Plus,
  Edit3,
  Trash2,
  Copy,
  Check,
  Terminal,
  Lock,
  X
} from "lucide-react";

export default function ScriptsManagementPage() {
  const [scripts, setScripts] = useState(adminScripts);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingScript, setEditingScript] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  // Form State
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Privilege Escalation");
  const [language, setLanguage] = useState("Bash");
  const [access, setAccess] = useState("Free");
  const [description, setDescription] = useState("");
  const [snippet, setSnippet] = useState("");

  const handleOpenNew = () => {
    setEditingScript(null);
    setName("");
    setCategory("Privilege Escalation");
    setLanguage("Bash");
    setAccess("Free");
    setDescription("");
    setSnippet("");
    setModalOpen(true);
  };

  const handleOpenEdit = (script) => {
    setEditingScript(script);
    setName(script.name);
    setCategory(script.category);
    setLanguage(script.language);
    setAccess(script.access);
    setDescription(script.description || "");
    setSnippet(script.snippet || "");
    setModalOpen(true);
  };

  const handleSaveScript = (e) => {
    e.preventDefault();
    if (editingScript) {
      setScripts((prev) =>
        prev.map((s) =>
          s.id === editingScript.id
            ? { ...s, name, category, language, access, description, snippet }
            : s
        )
      );
    } else {
      const newScript = {
        id: `script-${Date.now()}`,
        name,
        category,
        language,
        access,
        downloads: 0,
        snippet,
        description,
      };
      setScripts((prev) => [newScript, ...prev]);
    }
    setModalOpen(false);
  };

  const handleCopySnippet = (snippetText, id) => {
    navigator.clipboard.writeText(snippetText);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = () => {
    if (deleteId) {
      setScripts((prev) => prev.filter((s) => s.id !== deleteId));
      setDeleteId(null);
    }
  };

  const columns = [
    {
      header: "Script Name & Snippet",
      accessor: "name",
      cell: (row) => (
        <div className="space-y-1.5 max-w-lg">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-100">{row.name}</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 font-mono">
              {row.category}
            </span>
          </div>
          <pre className="p-2.5 rounded-xl bg-[#0A0E1A] border border-slate-800 text-cyan-300 font-mono text-[11px] overflow-x-auto whitespace-pre-wrap">
            {row.snippet}
          </pre>
        </div>
      ),
    },
    {
      header: "Language",
      accessor: "language",
      cell: (row) => (
        <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
          {row.language}
        </span>
      ),
    },
    {
      header: "Access",
      accessor: "access",
      cell: (row) => (
        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-800 text-slate-300">
          {row.access}
        </span>
      ),
    },
    {
      header: "Downloads",
      accessor: "downloads",
      cell: (row) => (
        <span className="text-xs font-mono text-slate-400">
          ⬇️ {row.downloads.toLocaleString()}
        </span>
      ),
    },
    {
      header: "Actions",
      accessor: "actions",
      sortable: false,
      cell: (row) => (
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleCopySnippet(row.snippet, row.id)}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-300"
            title="Copy Snippet"
          >
            {copiedId === row.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => handleOpenEdit(row)}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-300"
            title="Edit Script"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => {
              setDeleteId(row.id);
              setConfirmOpen(true);
            }}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-red-500/50 text-slate-400 hover:text-red-400"
            title="Delete Script"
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
            Scripts & One-Liners CMS
          </h1>
          <p className="text-xs text-slate-400">
            Store automation one-liners, recon payloads, privilege escalation checks, and PowerShell scripts.
          </p>
        </div>

        <button
          onClick={handleOpenNew}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs transition-colors shadow-[0_0_15px_rgba(16,185,129,0.2)]"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>Add Shell Script</span>
        </button>
      </div>

      <DataTable
        columns={columns}
        data={scripts}
        searchKey="name"
        searchPlaceholder="Search scripts by title, language, category..."
      />

      {/* Script Drawer */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn font-mono">
          <div className="w-full max-w-xl bg-[#111827] border border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100">
                {editingScript ? `Edit Script: ${editingScript.name}` : "Add New Shell Script"}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-500 hover:text-slate-300">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveScript} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-200">Script Title</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. SUID Privilege Escalation Checker"
                  className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-100 rounded-xl px-3 py-2 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-200">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-100 rounded-xl px-3 py-2 focus:outline-none"
                  >
                    <option value="One-Liners">One-Liners</option>
                    <option value="Privilege Escalation">Privilege Escalation</option>
                    <option value="Active Directory">Active Directory</option>
                    <option value="Reconnaissance">Reconnaissance</option>
                    <option value="Post Exploitation">Post Exploitation</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-200">Language</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-100 rounded-xl px-3 py-2 focus:outline-none"
                  >
                    <option value="Bash">Bash</option>
                    <option value="PowerShell">PowerShell</option>
                    <option value="Python">Python</option>
                    <option value="JavaScript">JavaScript</option>
                    <option value="CMD">CMD</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-200">Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Operational purpose of this script..."
                  className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-100 rounded-xl p-3 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-200">Executable Code Snippet</label>
                <textarea
                  rows={4}
                  required
                  value={snippet}
                  onChange={(e) => setSnippet(e.target.value)}
                  placeholder="Paste bash/powershell snippet here..."
                  className="w-full bg-[#0A0E1A] border border-slate-800 text-cyan-300 font-mono text-xs rounded-xl p-3 focus:outline-none"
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
                  className="px-4 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold"
                >
                  Save Script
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
        title="Delete Script"
        message="Are you sure you want to delete this script?"
      />
    </div>
  );
}
