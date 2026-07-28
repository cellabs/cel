"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, FileText, Wrench, Code2, BellRing, FolderPlus, X } from "lucide-react";

export default function QuickActionFAB() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 font-mono">
      {open && (
        <div className="mb-3 space-y-2 flex flex-col items-end animate-fadeIn">
          <Link
            href="/admin/vault/new"
            onClick={() => setOpen(false)}
            className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-[#111827] border border-cyan-500/50 text-cyan-300 hover:bg-cyan-500/20 text-xs shadow-2xl transition-all"
          >
            <span>+ Writeup Note</span>
            <FileText className="w-4 h-4 text-cyan-400" />
          </Link>

          <Link
            href="/admin/tools?action=new"
            onClick={() => setOpen(false)}
            className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-[#111827] border border-purple-500/50 text-purple-300 hover:bg-purple-500/20 text-xs shadow-2xl transition-all"
          >
            <span>+ Upload Tool</span>
            <Wrench className="w-4 h-4 text-purple-400" />
          </Link>

          <Link
            href="/admin/scripts?action=new"
            onClick={() => setOpen(false)}
            className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-[#111827] border border-emerald-500/50 text-emerald-300 hover:bg-emerald-500/20 text-xs shadow-2xl transition-all"
          >
            <span>+ Add Script</span>
            <Code2 className="w-4 h-4 text-emerald-400" />
          </Link>

          <Link
            href="/admin/notifications?action=new"
            onClick={() => setOpen(false)}
            className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-[#111827] border border-amber-500/50 text-amber-300 hover:bg-amber-500/20 text-xs shadow-2xl transition-all"
          >
            <span>+ Announcement</span>
            <BellRing className="w-4 h-4 text-amber-400" />
          </Link>
        </div>
      )}

      <button
        onClick={() => setOpen(!open)}
        className={`w-12 h-12 rounded-2xl flex items-center justify-center text-slate-950 font-extrabold shadow-[0_0_25px_rgba(0,240,255,0.4)] transition-all ${
          open ? "bg-red-400 rotate-45 text-slate-950" : "bg-cyan-400 hover:bg-cyan-300 hover:scale-105"
        }`}
        title="Quick Actions"
      >
        <Plus className="w-6 h-6 stroke-[3]" />
      </button>
    </div>
  );
}
