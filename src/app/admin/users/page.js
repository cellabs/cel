"use client";

import React, { useState } from "react";
import DataTable from "@/components/admin/DataTable";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { adminUsers } from "@/data/adminMockData";
import {
  Users,
  Shield,
  Lock,
  Ban,
  CheckCircle2,
  Key,
  DollarSign,
  Crown,
  Search,
  MoreHorizontal
} from "lucide-react";

export default function UserManagementPage() {
  const [users, setUsers] = useState(adminUsers);
  const [selectedUser, setSelectedUser] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [banUserId, setBanUserId] = useState(null);

  const handleBanToggle = (userId) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, status: u.status === "Banned" ? "Active" : "Banned" }
          : u
      )
    );
  };

  const handlePromote = (userId) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId
          ? { ...u, membership: "Lifetime", role: "Editor" }
          : u
      )
    );
    alert("User promoted to Security Editor with Lifetime VIP access!");
  };

  const columns = [
    {
      header: "User & Email",
      accessor: "name",
      cell: (row) => (
        <div className="space-y-0.5">
          <div className="font-bold text-slate-100 flex items-center space-x-1.5">
            <span>{row.name}</span>
            {row.role !== "User" && (
              <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold">
                {row.role}
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-400 font-mono">{row.email}</p>
        </div>
      ),
    },
    {
      header: "Membership Tier",
      accessor: "membership",
      cell: (row) => (
        <span
          className={`flex items-center space-x-1 px-2.5 py-1 rounded-full text-[10px] font-bold w-fit ${
            row.membership === "Lifetime"
              ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
              : row.membership === "Premium"
              ? "bg-purple-500/20 text-purple-300 border border-purple-500/40"
              : "bg-slate-800 text-slate-400"
          }`}
        >
          {row.membership !== "Free" && <Crown className="w-3 h-3" />}
          <span>{row.membership}</span>
        </span>
      ),
    },
    {
      header: "Status",
      accessor: "status",
      cell: (row) => (
        <span
          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
            row.status === "Active"
              ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
              : "bg-red-500/10 text-red-400 border border-red-500/30"
          }`}
        >
          {row.status}
        </span>
      ),
    },
    {
      header: "Downloads",
      accessor: "downloadsCount",
      cell: (row) => <span className="font-mono text-slate-300">{row.downloadsCount}</span>,
    },
    {
      header: "Total Spent",
      accessor: "totalSpent",
      cell: (row) => (
        <span className="font-mono font-bold text-emerald-400">{row.totalSpent}</span>
      ),
    },
    {
      header: "Actions",
      accessor: "actions",
      sortable: false,
      cell: (row) => (
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handlePromote(row.id)}
            className="px-2 py-1 rounded-lg bg-slate-900 border border-slate-800 hover:border-amber-500/50 text-amber-300 text-[10px] font-bold"
            title="Promote User"
          >
            Promote
          </button>
          <button
            onClick={() => handleBanToggle(row.id)}
            className={`p-1.5 rounded-lg border text-xs font-bold ${
              row.status === "Banned"
                ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                : "bg-red-500/20 border-red-500/40 text-red-300"
            }`}
            title={row.status === "Banned" ? "Unban User" : "Ban User"}
          >
            <Ban className="w-3.5 h-3.5" />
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
            Users & Membership Management
          </h1>
          <p className="text-xs text-slate-400">
            Monitor free vs. premium subscriptions, manage access permissions, and handle security audits.
          </p>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={users}
        searchKey="email"
        searchPlaceholder="Search users by name, email, or tier..."
      />
    </div>
  );
}
