"use client";

import React, { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import RichMarkdownEditor from "@/components/admin/RichMarkdownEditor";
import ConfirmDialog from "@/components/admin/ConfirmDialog";
import { adminVaultResources, adminCategories } from "@/data/adminMockData";
import {
  ArrowLeft,
  Save,
  Rocket,
  Copy,
  Trash2,
  Lock,
  Globe,
  Clock,
  CheckCircle2,
  Sparkles,
  Calendar
} from "lucide-react";

export default function EditVaultResourcePage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const router = useRouter();

  const resourceId = params?.id;
  const existingResource = adminVaultResources.find((r) => r.id === resourceId) || adminVaultResources[0];

  const [title, setTitle] = useState(existingResource.title);
  const [slug, setSlug] = useState(existingResource.slug);
  const [category, setCategory] = useState(existingResource.category);
  const [subcategory, setSubcategory] = useState(existingResource.subcategory);
  const [difficulty, setDifficulty] = useState(existingResource.difficulty);
  const [access, setAccess] = useState(existingResource.access);
  const [status, setStatus] = useState(existingResource.status);
  const [version, setVersion] = useState(existingResource.version);
  const [shortDesc, setShortDesc] = useState(existingResource.shortDesc);
  const [tags, setTags] = useState(existingResource.tags?.join(", ") || "");
  const [featured, setFeatured] = useState(existingResource.featured || false);
  const [seoTitle, setSeoTitle] = useState(existingResource.seoTitle || "");
  const [content, setContent] = useState(existingResource.content || "");

  const [deleteOpen, setDeleteOpen] = useState(false);

  const handleSave = (publishNow = false) => {
    const finalStatus = publishNow ? "Published" : status;
    alert(`Resource "${title}" updated as ${finalStatus} (Version: ${version})!`);
    router.push("/admin/vault");
  };

  const handleDuplicate = () => {
    alert(`Duplicated "${title}" as a new draft template!`);
    router.push("/admin/vault/new");
  };

  return (
    <div className="space-y-6 font-mono pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <Link
            href="/admin/vault"
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-extrabold text-slate-100 font-heading">
                Edit Resource: {title}
              </h1>
              <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold text-[10px] border border-cyan-500/40">
                {version}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              ID: {existingResource.id} • Last modified: {existingResource.updatedAt}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 flex-wrap gap-y-2">
          <button
            onClick={handleDuplicate}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 font-bold text-xs transition-colors"
            title="Duplicate as New Resource"
          >
            <Copy className="w-3.5 h-3.5 text-purple-400" />
            <span>Duplicate</span>
          </button>

          <button
            onClick={() => setDeleteOpen(true)}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-red-500/50 text-red-400 font-bold text-xs transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete</span>
          </button>

          <button
            onClick={() => handleSave(false)}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 font-bold text-xs transition-colors"
          >
            <Save className="w-4 h-4 text-amber-400" />
            <span>Save Draft</span>
          </button>

          <button
            onClick={() => handleSave(true)}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-xs transition-colors shadow-[0_0_15px_rgba(0,240,255,0.2)]"
          >
            <Rocket className="w-4 h-4" />
            <span>Publish Now</span>
          </button>
        </div>
      </div>

      {/* Main Form Fields */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Resource Configuration
            </h2>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">Resource Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-100 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">URL Slug</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full bg-[#0A0E1A] border border-slate-800 text-cyan-300 rounded-xl px-3.5 py-2 text-xs focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">Short Summary</label>
              <textarea
                rows={2}
                value={shortDesc}
                onChange={(e) => setShortDesc(e.target.value)}
                className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-200 rounded-xl p-3 text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-200">
              Markdown Article Content
            </label>

            <RichMarkdownEditor
              value={content}
              onChange={setContent}
              onSave={() => handleSave(false)}
              status={status}
              onStatusChange={setStatus}
              version={version}
              onVersionChange={setVersion}
            />
          </div>
        </div>

        {/* Taxonomy */}
        <div className="space-y-6">
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Taxonomy & Access
            </h2>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
              >
                {adminCategories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">Subcategory</label>
              <input
                type="text"
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
              >
                <option value="Beginner">Beginner 🛡️</option>
                <option value="Intermediate">Intermediate ⚔️</option>
                <option value="Advanced">Advanced 🔥</option>
                <option value="Red Team">Red Team 💀</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">Access Tier</label>
              <select
                value={access}
                onChange={(e) => setAccess(e.target.value)}
                className="w-full bg-[#0A0E1A] border border-slate-800 text-purple-300 font-bold rounded-xl px-3 py-2 text-xs focus:outline-none"
              >
                <option value="Free">Free Tier</option>
                <option value="Premium">Premium Pro 👑</option>
                <option value="Exclusive">Exclusive VIP 🔒</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">Tags</label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => {
          alert(`Deleted resource ${title}`);
          router.push("/admin/vault");
        }}
        title="Delete Vault Resource"
        message="Are you sure you want to delete this resource?"
      />
    </div>
  );
}
