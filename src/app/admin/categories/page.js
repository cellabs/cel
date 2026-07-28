"use client";

import React, { useState } from "react";
import { adminCategories } from "@/data/adminMockData";
import {
  FolderOpen,
  Plus,
  Edit3,
  Trash2,
  ChevronRight,
  FolderTree,
  Tag,
  Check,
  X
} from "lucide-react";

export default function CategoriesManagementPage() {
  const [categories, setCategories] = useState(adminCategories);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const [name, setName] = useState("");
  const [color, setColor] = useState("#00F0FF");
  const [subcats, setSubcats] = useState("");

  const handleOpenNew = () => {
    setEditingCategory(null);
    setName("");
    setColor("#00F0FF");
    setSubcats("");
    setModalOpen(true);
  };

  const handleOpenEdit = (cat) => {
    setEditingCategory(cat);
    setName(cat.name);
    setColor(cat.color);
    setSubcats(cat.subcategories ? cat.subcategories.join(", ") : "");
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const subList = subcats.split(",").map((s) => s.trim()).filter(Boolean);

    if (editingCategory) {
      setCategories((prev) =>
        prev.map((c) =>
          c.id === editingCategory.id
            ? { ...c, name, color, subcategories: subList }
            : c
        )
      );
    } else {
      const newCat = {
        id: `cat-${Date.now()}`,
        name,
        slug: name.toLowerCase().replace(/\s+/g, "-"),
        color,
        count: 0,
        order: categories.length + 1,
        subcategories: subList,
      };
      setCategories((prev) => [...prev, newCat]);
    }
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-6 font-mono">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-100 font-heading">
            Category Architecture
          </h1>
          <p className="text-xs text-slate-400">
            Structure parent categories, sub-topics, hex theme badges, and navigation hierarchies.
          </p>
        </div>

        <button
          onClick={handleOpenNew}
          className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-xs transition-colors shadow-[0_0_15px_rgba(0,240,255,0.2)]"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span>New Category</span>
        </button>
      </div>

      {/* Category Cards Tree */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-[#111827] border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4 hover:border-slate-700 transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div
                  className="w-4 h-4 rounded-full border shadow-sm shrink-0"
                  style={{ backgroundColor: cat.color, borderColor: cat.color }}
                />
                <div>
                  <h3 className="font-bold text-slate-100 text-sm">{cat.name}</h3>
                  <p className="text-[10px] text-slate-500 font-mono">
                    {cat.count} Associated Resources
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleOpenEdit(cat)}
                  className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-300 text-xs"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(cat.id)}
                  className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-red-500/50 text-slate-400 hover:text-red-400 text-xs"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Subcategories */}
            <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                Subcategories ({cat.subcategories?.length || 0})
              </span>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {cat.subcategories?.map((sub, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-[#0A0E1A] border border-slate-800 text-slate-300 text-[11px]"
                  >
                    {sub}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Category Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn font-mono">
          <div className="w-full max-w-md bg-[#111827] border border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-100">
                {editingCategory ? `Edit Category: ${editingCategory.name}` : "Create Category"}
              </h3>
              <button onClick={() => setModalOpen(false)} className="text-slate-500 hover:text-slate-300">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-200">Category Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Cloud Security"
                  className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-100 rounded-xl px-3 py-2 focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-200">Accent Color (Hex)</label>
                <div className="flex items-center space-x-2">
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-8 h-8 rounded-lg bg-transparent border-0 cursor-pointer"
                  />
                  <input
                    type="text"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="w-full bg-[#0A0E1A] border border-slate-800 text-cyan-300 font-bold rounded-xl px-3 py-2 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-200">Subcategories (Comma separated)</label>
                <textarea
                  rows={3}
                  value={subcats}
                  onChange={(e) => setSubcats(e.target.value)}
                  placeholder="AWS IAM, GCP Tokens, Azure Entra ID"
                  className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-200 rounded-xl p-3 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-cyan-400 text-slate-950 font-bold"
                >
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
