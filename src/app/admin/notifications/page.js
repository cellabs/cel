"use client";

import React, { useState } from "react";
import { adminNotifications } from "@/data/adminMockData";
import { BellRing, Plus, Trash2, CheckCircle2, AlertTriangle, Send, X } from "lucide-react";

export default function NotificationsManagementPage() {
  const [notifs, setNotifs] = useState(adminNotifications);
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState("announcement");

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title) return;
    const newNotif = {
      id: `notif-${Date.now()}`,
      title,
      message,
      type,
      status: "Active",
      targetAudience: "All Users",
      createdAt: new Date().toISOString().split("T")[0],
    };
    setNotifs((prev) => [newNotif, ...prev]);
    setTitle("");
    setMessage("");
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    setNotifs((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="space-y-6 font-mono">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100 font-heading">
            Notifications & Banners
          </h1>
          <p className="text-xs text-slate-400">
            Create global announcement banners, popup alerts, and system maintenance notifications.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs transition-colors shadow-[0_0_15px_rgba(245,158,11,0.2)]"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>New Announcement</span>
        </button>
      </div>

      <div className="space-y-3">
        {notifs.map((n) => (
          <div
            key={n.id}
            className="p-5 bg-[#111827] border border-slate-800 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-700 transition-all shadow-xl"
          >
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="font-bold text-slate-100 text-sm">{n.title}</span>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                    n.status === "Active"
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                  }`}
                >
                  {n.status}
                </span>
              </div>
              <p className="text-xs text-slate-300 font-sans">{n.message}</p>
              <span className="text-[10px] text-slate-500">Created on {n.createdAt}</span>
            </div>

            <button
              onClick={() => handleDelete(n.id)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-red-400 shrink-0 self-start sm:self-auto"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md font-mono">
          <div className="w-full max-w-md bg-[#111827] border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100">Create Banner Announcement</h3>
              <button onClick={() => setModalOpen(false)}>
                <X className="w-4 h-4 text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-200">Announcement Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="🔥 NEW: Active Directory Module Released"
                  className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-100 rounded-xl px-3 py-2 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-200">Message Body</label>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Detailed announcement copy..."
                  className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-200 rounded-xl p-3 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs"
              >
                Broadcast Announcement
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
