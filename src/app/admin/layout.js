"use client";

import React, { useState } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminTopbar from "@/components/admin/AdminTopbar";
import CommandPaletteModal from "@/components/admin/CommandPaletteModal";
import QuickActionFAB from "@/components/admin/QuickActionFAB";

export default function AdminLayout({ children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-slate-100 flex font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Sidebar */}
      <AdminSidebar collapsed={collapsed} setCollapsed={setCollapsed} />

      {/* Main Wrapper */}
      <div
        className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${
          collapsed ? "ml-16" : "ml-64"
        }`}
      >
        {/* Topbar */}
        <AdminTopbar onOpenCommandPalette={() => setCommandPaletteOpen(true)} />

        {/* Dynamic Page Content */}
        <main className="p-4 md:p-6 flex-1 bg-[#0A0E1A] max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Global Command Palette */}
      <CommandPaletteModal
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />

      {/* Floating Action Menu */}
      <QuickActionFAB />
    </div>
  );
}
