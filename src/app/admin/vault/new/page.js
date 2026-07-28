"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import RichMarkdownEditor from "@/components/admin/RichMarkdownEditor";
import { adminCategories } from "@/data/adminMockData";
import {
  ArrowLeft,
  Save,
  Rocket,
  Lock,
  Tag,
  Clock,
  Globe,
  Sparkles,
  FileText,
  Calendar
} from "lucide-react";

export default function NewVaultWriteupPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("Active Directory");
  const [subcategory, setSubcategory] = useState("Kerberos Exploitation");
  const [difficulty, setDifficulty] = useState("Advanced");
  const [access, setAccess] = useState("Premium");
  const [status, setStatus] = useState("Draft");
  const [version, setVersion] = useState("v1.0");
  const [shortDesc, setShortDesc] = useState("");
  const [tags, setTags] = useState("ad, kerberos, impacket, delegation");
  const [featured, setFeatured] = useState(false);
  const [scheduledDate, setScheduledDate] = useState("");
  const [seoTitle, setSeoTitle] = useState("");
  const [content, setContent] = useState(`# New Offensive Security Writeup

## 1. Executive Summary
Provide a brief overview of the research, vulnerability class, or offensive tradecraft.

## 2. Technical Breakdown
Explain the vulnerability mechanics or post-exploitation steps.

\`\`\`bash
# Shell command example
nmap -sV -sC 10.10.10.1
\`\`\`

> ⚠️ **Red Team Tip:** Always ensure you have authorization before performing assessments!
`);

  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    setSlug(
      newTitle
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
    );
    if (!seoTitle) setSeoTitle(`${newTitle} - CyberForge Vault`);
  };

  const handleSave = (publishNow = false) => {
    const finalStatus = publishNow ? "Published" : status;
    alert(`Resource "${title || "Untitled"}" saved as ${finalStatus}!`);
    router.push("/admin/vault");
  };

  return (
    <div className="space-y-6 font-mono pb-12">
      {/* Back Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <Link
            href="/admin/vault"
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl font-extrabold text-slate-100 font-heading">
              Create New Vault Resource
            </h1>
            <p className="text-xs text-slate-400">
              Draft markdown research, code snippets, and methodologies.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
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
        {/* Left 2 Cols: Title, Short Desc, Markdown Editor */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Resource Metadata
            </h2>

            {/* Title */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">
                Resource Title <span className="text-cyan-400">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={handleTitleChange}
                placeholder="e.g. Active Directory Kerberoasting & Delegation Attacks"
                className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-100 placeholder-slate-500 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>

            {/* Slug */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">URL Slug</label>
              <div className="flex items-center rounded-xl bg-[#0A0E1A] border border-slate-800 px-3 py-2 text-xs text-slate-400">
                <span className="text-slate-600 mr-1">cyberforge.org/vault/</span>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full bg-transparent text-cyan-300 focus:outline-none"
                />
              </div>
            </div>

            {/* Short Description */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">Short Summary</label>
              <textarea
                rows={2}
                value={shortDesc}
                onChange={(e) => setShortDesc(e.target.value)}
                placeholder="Brief excerpt displayed on resource cards and search results..."
                className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-200 placeholder-slate-500 rounded-xl p-3 text-xs focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          {/* Markdown Editor */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-200 flex items-center justify-between">
              <span>Full Article Markdown Content</span>
              <span className="text-slate-500 text-[10px]">Supports Code Blocks & Callouts</span>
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

        {/* Right 1 Col: Taxonomy, Access, SEO & Scheduling */}
        <div className="space-y-6">
          {/* Categorization & Access */}
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Taxonomy & Access
            </h2>

            {/* Category */}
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

            {/* Subcategory */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">Subcategory</label>
              <input
                type="text"
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                placeholder="e.g. Kerberos Exploitation"
                className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
              />
            </div>

            {/* Difficulty */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">Difficulty Level</label>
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

            {/* Access Tier */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">Access Tier</label>
              <select
                value={access}
                onChange={(e) => setAccess(e.target.value)}
                className="w-full bg-[#0A0E1A] border border-slate-800 text-purple-300 font-bold rounded-xl px-3 py-2 text-xs focus:outline-none"
              >
                <option value="Free">Free Tier (Public)</option>
                <option value="Premium">Premium Pro Only 👑</option>
                <option value="Exclusive">Exclusive VIP Access 🔒</option>
              </select>
            </div>

            {/* Tags */}
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">Tags (comma separated)</label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="ad, kerberos, impacket"
                className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
              />
            </div>

            {/* Featured Checkbox */}
            <div className="pt-2 flex items-center space-x-2">
              <input
                type="checkbox"
                id="featured-toggle"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="rounded border-slate-800 bg-slate-900 text-cyan-500 focus:ring-0"
              />
              <label htmlFor="featured-toggle" className="text-xs font-bold text-slate-200 cursor-pointer">
                Feature on Vault Homepage Banner
              </label>
            </div>
          </div>

          {/* Publishing & Schedule */}
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Publishing Schedule
            </h2>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200 flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                <span>Schedule Automatic Publish</span>
              </label>
              <input
                type="datetime-local"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
              />
              <span className="text-[10px] text-slate-500">Leave blank to publish immediately</span>
            </div>
          </div>

          {/* SEO Metadata */}
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              SEO Optimization
            </h2>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-200">Meta Title</label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                placeholder="Page Title for Google search"
                className="w-full bg-[#0A0E1A] border border-slate-800 text-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
