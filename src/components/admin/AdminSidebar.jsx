"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderTree,
  Wrench,
  Code2,
  Tags,
  FolderOpen,
  Image as ImageIcon,
  Users,
  BarChart3,
  BellRing,
  Settings,
  ChevronLeft,
  ChevronRight,
  Shield,
  ExternalLink,
  Sparkles,
  Command,
  HelpCircle,
  FileCode2,
  Lock,
  Search
} from "lucide-react";

export default function AdminSidebar({ collapsed, setCollapsed }) {
  const pathname = usePathname();

  const navigation = [
    {
      group: "CONTENT CMS",
      items: [
        { name: "Overview", href: "/admin", icon: LayoutDashboard, badge: null },
        { name: "Vault CMS", href: "/admin/vault", icon: FolderTree, badge: "184" },
        { name: "Tools Arsenal", href: "/admin/tools", icon: Wrench, badge: "42" },
        { name: "Scripts & 1-Liners", href: "/admin/scripts", icon: Code2, badge: "96" },
        { name: "Categories", href: "/admin/categories", icon: FolderOpen, badge: null },
        { name: "Tags Manager", href: "/admin/tags", icon: Tags, badge: null },
        { name: "Media Library", href: "/admin/media", icon: ImageIcon, badge: "PDF/Zip" },
      ],
    },
    {
      group: "MANAGEMENT",
      items: [
        { name: "Users & Membership", href: "/admin/users", icon: Users, badge: "8.7k Pro" },
        { name: "Analytics & Traffic", href: "/admin/analytics", icon: BarChart3, badge: "+18%" },
        { name: "Notifications Center", href: "/admin/notifications", icon: BellRing, badge: "2 Active" },
      ],
    },
    {
      group: "SYSTEM",
      items: [
        { name: "CMS Settings", href: "/admin/settings", icon: Settings, badge: null },
      ],
    },
  ];

  return (
    <aside
      className={`fixed top-0 left-0 z-40 h-screen bg-[#0A0E1A] border-r border-slate-800/90 transition-all duration-300 flex flex-col justify-between select-none ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Top Branding Section */}
      <div className="flex flex-col">
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-800/80 bg-[#0D1117]">
          {!collapsed && (
            <Link href="/admin" className="flex items-center space-x-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/40 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/20 transition-all shadow-[0_0_12px_rgba(0,240,255,0.2)]">
                <Shield className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center space-x-1">
                  <span className="font-heading font-extrabold text-slate-100 text-sm tracking-wider">
                    CYBERFORGE
                  </span>
                  <span className="px-1.5 py-0.2 text-[9px] font-mono font-bold text-cyan-400 bg-cyan-500/10 border border-cyan-500/30 rounded">
                    CMS
                  </span>
                </div>
                <span className="text-[10px] font-mono text-slate-500">
                  OffSec Control Center
                </span>
              </div>
            </Link>
          )}

          {collapsed && (
            <div className="w-full flex justify-center">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                <Shield className="w-4 h-4" />
              </div>
            </div>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 hover:border-slate-700 transition-colors ${
              collapsed ? "hidden md:block" : ""
            }`}
            title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Section */}
        <div className="px-2 py-4 space-y-6 overflow-y-auto max-h-[calc(100vh-140px)] scrollbar-thin scrollbar-thumb-slate-800">
          {navigation.map((section, idx) => (
            <div key={idx} className="space-y-1">
              {!collapsed && (
                <div className="px-3 text-[10px] font-mono font-bold text-slate-500 tracking-wider mb-2">
                  {section.group}
                </div>
              )}

              {section.items.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-mono transition-all duration-150 ${
                      isActive
                        ? "bg-cyan-500/15 text-cyan-300 font-bold border border-cyan-500/40 shadow-[0_0_15px_rgba(0,240,255,0.1)]"
                        : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 border border-transparent"
                    }`}
                    title={collapsed ? item.name : undefined}
                  >
                    <div className="flex items-center space-x-3 min-w-0">
                      <item.icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? "text-cyan-400" : "text-slate-400 group-hover:text-slate-200"
                        }`}
                      />
                      {!collapsed && <span className="truncate">{item.name}</span>}
                    </div>

                    {!collapsed && item.badge && (
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                          isActive
                            ? "bg-cyan-400 text-slate-950 font-bold"
                            : "bg-slate-800 text-slate-400 border border-slate-700/80"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Footer Actions */}
      <div className="p-3 border-t border-slate-800/80 bg-[#0D1117] space-y-2">
        {!collapsed && (
          <div className="flex items-center justify-between px-2 py-1.5 text-[10px] font-mono text-slate-500 bg-slate-900/60 rounded-lg border border-slate-800/80">
            <span className="flex items-center space-x-1">
              <Command className="w-3 h-3 text-cyan-400" />
              <span>Palette</span>
            </span>
            <kbd className="px-1.5 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700">
              Ctrl+K
            </kbd>
          </div>
        )}

        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-mono text-slate-300 hover:text-cyan-400 bg-slate-900/80 hover:bg-slate-800 border border-slate-800 transition-colors"
          title={collapsed ? "Open Public Website" : undefined}
        >
          <div className="flex items-center space-x-2">
            <ExternalLink className="w-4 h-4 text-cyan-400" />
            {!collapsed && <span>View Public Site</span>}
          </div>
          {!collapsed && <span className="text-[10px] text-emerald-400 font-bold">LIVE</span>}
        </Link>
      </div>
    </aside>
  );
}
