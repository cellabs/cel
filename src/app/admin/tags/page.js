"use client";

import React, { useState } from "react";
import { adminTags } from "@/data/adminMockData";
import { Tags, Plus, Edit3, Trash2, Search, X } from "lucide-react";

export default function TagsManagementPage() {
  const [tags, setTags] = useState(adminTags);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [color, setColor] = useState("#00F0FF");

  const filteredTags = tags.filter((t) => t.name.toLowerCase().includes(search.toLowerCase()));

  const handleAddTag = (e) => {
    e.preventDefault();
    if (!name) return;
    const newTag = {
      id: `tag-${Date.now()}`,
      name: name.toLowerCase().replace(/\s+/g, "-"),
      color,
      count: 0,
    };
    setTags((prev) => [...prev, newTag]);
    setName("");
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    setTags((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="space-y-6 font-mono">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100 font-heading">Tags Manager</h1>
          <p className="text-xs text-slate-400">
            Create taxonomy tags for cross-referencing Writeups, Tools, and Shell Scripts.
          </p>
        </div>

        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-xs transition-colors shadow-[0_0_15px_rgba(0,240,255,0.2)]"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>New Tag</span>
        </button>
      </div>

      <div className="flex items-center space-x-3 bg-[#111827] border border-slate-800 rounded-2xl p-3">
        <Search className="w-4 h-4 text-slate-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter tags..."
          className="w-full bg-transparent text-xs text-slate-200 focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {filteredTags.map((tag) => (
          <div
            key={tag.id}
            className="p-3.5 bg-[#111827] border border-slate-800 rounded-xl flex items-center justify-between gap-2 hover:border-slate-700 transition-all"
          >
            <div className="flex items-center space-x-2 min-w-0">
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: tag.color }}
              />
              <span className="text-xs font-bold text-slate-200 truncate">#{tag.name}</span>
            </div>

            <div className="flex items-center space-x-1.5 shrink-0">
              <span className="text-[10px] text-slate-500 font-bold">{tag.count}</span>
              <button
                onClick={() => handleDelete(tag.id)}
                className="text-slate-600 hover:text-red-400"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md font-mono">
          <div className="w-full max-w-sm bg-[#111827] border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="text-xs font-bold text-slate-100">Create Tag</h3>
              <button onClick={() => setModalOpen(false)}>
                <X className="w-4 h-4 text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleAddTag} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-200">Tag Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. bloodhound"
                  className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-100 rounded-xl px-3 py-2 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-200">Tag Badge Color</label>
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-full h-8 rounded-xl bg-transparent border-0 cursor-pointer"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-cyan-400 text-slate-950 font-bold"
              >
                Save Tag
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
