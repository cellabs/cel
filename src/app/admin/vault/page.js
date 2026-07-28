"use client";

import React, { useState } from "react";
import Link from "next/link";
import DataTable from "@/components/admin/DataTable";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { adminVaultResources } from "@/data/adminMockData";
import {
  FileText,
  Plus,
  Edit3,
  Trash2,
  Lock,
  Eye,
  Download,
  CheckCircle2,
  Clock,
  Sparkles,
  Search,
  Filter
} from "lucide-react";

export default function VaultManagementPage() {
  const [resources, setResources] = useState(adminVaultResources);
  const [activeStatusFilter, setActiveStatusFilter] = useState("All");
  const [deleteId, setDeleteId] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const filteredResources = resources.filter((item) => {
    if (activeStatusFilter === "All") return true;
    return item.status === activeStatusFilter;
  });

  const handleDeleteConfirm = () => {
    if (deleteId) {
      setResources((prev) => prev.filter((r) => r.id !== deleteId));
      setDeleteId(null);
    }
  };

  const handleBulkDelete = (selectedIds) => {
    setResources((prev) => prev.filter((r) => !selectedIds.includes(r.id)));
  };

  const handleBulkPublish = (selectedIds) => {
    setResources((prev) =>
      prev.map((r) => (selectedIds.includes(r.id) ? { ...r, status: "Published" } : r))
    );
  };

  const columns = [
    {
      header: "Title & Version",
      accessor: "title",
      cell: (row) => (
        <div className="space-y-1 max-w-sm">
          <Link
            href={`/admin/vault/${row.id}/edit`}
            className="font-bold text-slate-100 hover:text-cyan-300 transition-colors line-clamp-1 block"
          >
            {row.title}
          </Link>
          <div className="flex items-center space-x-2 text-[10px] text-slate-500">
            <span className="text-cyan-400 font-bold">{row.version}</span>
            <span>•</span>
            <span>By {row.author}</span>
            <span>•</span>
            <span>Updated {row.updatedAt}</span>
          </div>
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
      header: "Difficulty",
      accessor: "difficulty",
      cell: (row) => (
        <span
          className={`px-2 py-0.5 rounded font-mono text-[10px] font-bold ${
            row.difficulty === "Beginner"
              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
              : row.difficulty === "Intermediate"
              ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30"
              : row.difficulty === "Advanced"
              ? "bg-purple-500/10 text-purple-400 border border-purple-500/30"
              : "bg-red-500/10 text-red-400 border border-red-500/30"
          }`}
        >
          {row.difficulty}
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
      header: "Status",
      accessor: "status",
      cell: (row) => (
        <span
          className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
            row.status === "Published"
              ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
              : row.status === "Draft"
              ? "bg-amber-500/15 text-amber-300 border border-amber-500/30"
              : row.status === "In Review"
              ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/30"
              : "bg-purple-500/15 text-purple-300 border border-purple-500/30"
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      header: "Views / Downloads",
      accessor: "views",
      cell: (row) => (
        <div className="text-[11px] font-mono text-slate-400 space-y-0.5">
          <div>👁️ {row.views.toLocaleString()}</div>
          <div>⬇️ {row.downloads.toLocaleString()}</div>
        </div>
      ),
    },
    {
      header: "Actions",
      accessor: "actions",
      sortable: false,
      cell: (row) => (
        <div className="flex items-center space-x-2">
          <Link
            href={`/admin/vault/${row.id}/edit`}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-300"
            title="Edit Resource"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={() => {
              setDeleteId(row.id);
              setConfirmOpen(true);
            }}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-red-500/50 text-slate-400 hover:text-red-400"
            title="Delete Resource"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6 font-mono">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100 font-heading">
            Vault Knowledge CMS
          </h1>
          <p className="text-xs text-slate-400">
            Create, version, draft, schedule, and organize technical writeups and methodologies.
          </p>
        </div>

        <Link
          href="/admin/vault/new"
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-xs transition-colors shadow-[0_0_15px_rgba(0,240,255,0.2)]"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>New Vault Writeup</span>
        </Link>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 border-b border-slate-800">
        {["All", "Published", "Draft", "In Review", "Scheduled"].map((st) => (
          <button
            key={st}
            onClick={() => setActiveStatusFilter(st)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeStatusFilter === st
                ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                : "text-slate-400 hover:text-slate-200 bg-slate-900/60 border border-slate-800"
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={filteredResources}
        searchKey="title"
        searchPlaceholder="Search by title, category, tags..."
        onBulkDelete={handleBulkDelete}
        bulkActions={[
          {
            label: "Publish Selected",
            onClick: handleBulkPublish,
          },
        ]}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Vault Writeup"
        message="Are you sure you want to delete this resource? This will remove it from the knowledge vault and API responses."
      />
    </div>
  );
}
