"use client";

import React, { useState } from "react";
import { adminMediaFiles } from "@/data/adminMockData";
import {
  FolderOpen,
  Upload,
  FileText,
  Image as ImageIcon,
  FileArchive,
  Code2,
  Copy,
  Check,
  Trash2,
  ExternalLink,
  Search,
  Plus
} from "lucide-react";

export default function MediaLibraryPage() {
  const [files, setFiles] = useState(adminMediaFiles);
  const [copiedId, setCopiedId] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedFolder, setSelectedFolder] = useState("All");

  const folders = ["All", "Vault Diagrams", "PDF Downloads", "Wordlists", "Tools Binaries"];

  const filteredFiles = files.filter((f) => {
    const matchesFolder = selectedFolder === "All" || f.folder === selectedFolder;
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase());
    return matchesFolder && matchesSearch;
  });

  const handleCopyUrl = (url, id) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleFileUpload = (e) => {
    const uploaded = Array.from(e.target.files);
    if (uploaded.length === 0) return;

    const newMedia = uploaded.map((file, idx) => ({
      id: `media-${Date.now()}-${idx}`,
      name: file.name,
      type: file.type || "application/octet-stream",
      size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      dimensions: "Uploaded File",
      url: URL.createObjectURL(file),
      folder: selectedFolder === "All" ? "Vault Diagrams" : selectedFolder,
      createdAt: new Date().toISOString().split("T")[0],
    }));

    setFiles((prev) => [...newMedia, ...prev]);
  };

  const handleDelete = (id) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  return (
    <div className="space-y-6 font-mono">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100 font-heading">
            Media & File Library
          </h1>
          <p className="text-xs text-slate-400">
            Upload and organize diagrams, PDF cheat sheets, executable tool zip binaries, and wordlists.
          </p>
        </div>

        <label className="cursor-pointer flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-xs transition-colors shadow-[0_0_15px_rgba(0,240,255,0.2)]">
          <Upload className="w-4 h-4" />
          <span>Upload Asset</span>
          <input type="file" multiple onChange={handleFileUpload} className="hidden" />
        </label>
      </div>

      {/* Upload Dropzone */}
      <div className="p-6 border-2 border-dashed border-slate-800 hover:border-cyan-500/50 rounded-2xl bg-[#111827] text-center space-y-2 transition-colors">
        <Upload className="w-8 h-8 text-cyan-400 mx-auto" />
        <p className="text-xs font-bold text-slate-200">
          Drag & drop images, PDFs, ZIP archives, or code files here
        </p>
        <p className="text-[10px] text-slate-500">Supports PNG, JPG, PDF, ZIP, TXT, PY, GO up to 50MB</p>
      </div>

      {/* Folders & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2 overflow-x-auto pb-1">
          {folders.map((f) => (
            <button
              key={f}
              onClick={() => setSelectedFolder(f)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedFolder === f
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                  : "text-slate-400 bg-slate-900 border border-slate-800"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search files..."
            className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-200 rounded-xl pl-9 pr-3 py-1.5 text-xs focus:outline-none"
          />
        </div>
      </div>

      {/* Files Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredFiles.map((file) => (
          <div
            key={file.id}
            className="bg-[#111827] border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3 hover:border-slate-700 transition-all flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="h-32 rounded-xl bg-[#0A0E1A] border border-slate-800 flex items-center justify-center overflow-hidden relative">
                {file.type.startsWith("image") ? (
                  <img
                    src={file.url}
                    alt={file.name}
                    className="w-full h-full object-cover"
                  />
                ) : file.name.endsWith(".pdf") ? (
                  <FileText className="w-10 h-10 text-red-400" />
                ) : file.name.endsWith(".zip") ? (
                  <FileArchive className="w-10 h-10 text-purple-400" />
                ) : (
                  <Code2 className="w-10 h-10 text-cyan-400" />
                )}
              </div>

              <div>
                <p className="text-xs font-bold text-slate-100 truncate" title={file.name}>
                  {file.name}
                </p>
                <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1">
                  <span>{file.size}</span>
                  <span>{file.folder}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
              <button
                onClick={() => handleCopyUrl(file.url, file.id)}
                className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-cyan-300 text-[11px] font-bold"
              >
                {copiedId === file.id ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy URL</span>
                  </>
                )}
              </button>

              <button
                onClick={() => handleDelete(file.id)}
                className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-red-400"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
