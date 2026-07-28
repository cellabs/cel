"use client";

import React, { useState, useMemo } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GlobalPremiumBanner from "@/components/layout/GlobalPremiumBanner";
import VaultCard from "@/components/vault/VaultCard";
import FileExplorerView from "@/components/vault/FileExplorerView";
import SearchModal from "@/components/ui/SearchModal";
import { MOCK_RESOURCES, MOCK_CATEGORIES } from "@/data/mockData";
import {
  LayoutGrid,
  List,
  FolderTree,
  Search,
  Filter,
  X,
  Lock,
  FileText,
  Code,
  Terminal,
  Shield,
  Sparkles
} from "lucide-react";

export default function VaultPage() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState("grid"); // "grid" | "list" | "tree"
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [selectedAccess, setSelectedAccess] = useState("all");
  const [selectedType, setSelectedType] = useState("all");

  const filteredResources = useMemo(() => {
    return MOCK_RESOURCES.filter((res) => {
      // Search Query
      if (query) {
        const q = query.toLowerCase();
        const matchesQuery =
          res.title.toLowerCase().includes(q) ||
          res.category.toLowerCase().includes(q) ||
          res.shortDesc.toLowerCase().includes(q) ||
          res.tags.some((t) => t.toLowerCase().includes(q));
        if (!matchesQuery) return false;
      }

      // Category
      if (selectedCategory !== "all" && res.categorySlug !== selectedCategory) {
        return false;
      }

      // Difficulty
      if (selectedDifficulty !== "all" && res.difficulty !== selectedDifficulty) {
        return false;
      }

      // Access
      if (selectedAccess !== "all" && res.access !== selectedAccess) {
        return false;
      }

      // Type
      if (selectedType !== "all" && res.type !== selectedType) {
        return false;
      }

      return true;
    });
  }, [query, selectedCategory, selectedDifficulty, selectedAccess, selectedType]);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedDifficulty("all");
    setSelectedAccess("all");
    setSelectedType("all");
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <GlobalPremiumBanner />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Header */}
      <section className="pt-28 pb-12 bg-[#0D1117] border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400">
            <FolderTree className="w-4 h-4" />
            <span>cyberforge-vault://resource-explorer/</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-slate-100 font-heading">
                OffSec Knowledge Explorer
              </h1>
              <p className="text-xs text-slate-400 font-mono mt-1">
                Filter and inspect 540+ pentesting notes, custom scripts, payload collections, and AD attack paths.
              </p>
            </div>

            {/* View Mode Toggle Controls */}
            <div className="flex items-center bg-slate-900 border border-slate-800 p-1 rounded-xl shrink-0 font-mono text-xs">
              <button
                onClick={() => setViewMode("grid")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  viewMode === "grid"
                    ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 font-bold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>

              <button
                onClick={() => setViewMode("list")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  viewMode === "list"
                    ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 font-bold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>List</span>
              </button>

              <button
                onClick={() => setViewMode("tree")}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg transition-all ${
                  viewMode === "tree"
                    ? "bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <FolderTree className="w-3.5 h-3.5" />
                <span>Tree Explorer</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Vault Explorer Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-6">
        {/* Filter Controls Bar */}
        <div className="bg-[#111827] border border-slate-800 rounded-2xl p-4 space-y-4 shadow-xl">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by keywords, tags, CVEs, tools (e.g. Kerberos, SUID, Python)..."
              className="w-full bg-[#0D1117] border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            {/* Category Select */}
            <div className="flex items-center space-x-2">
              <span className="text-slate-400">Category:</span>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-[#0D1117] border border-slate-800 text-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-cyan-500/40"
              >
                <option value="all">All Categories</option>
                {MOCK_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div className="flex items-center space-x-1.5">
              <span className="text-slate-400">Difficulty:</span>
              {["all", "Beginner", "Intermediate", "Advanced", "Red Team"].map((diff) => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`px-2.5 py-1 rounded-lg border transition-all ${
                    selectedDifficulty === diff
                      ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold"
                      : "bg-[#0D1117] text-slate-400 border-slate-800 hover:text-slate-200"
                  }`}
                >
                  {diff === "all" ? "All" : diff}
                </button>
              ))}
            </div>

            {/* Access Filter */}
            <div className="flex items-center space-x-1.5">
              <span className="text-slate-400">Access:</span>
              {["all", "Free", "Premium"].map((acc) => (
                <button
                  key={acc}
                  onClick={() => setSelectedAccess(acc)}
                  className={`px-2.5 py-1 rounded-lg border transition-all ${
                    selectedAccess === acc
                      ? "bg-purple-500/20 text-purple-300 border-purple-500/40 font-bold"
                      : "bg-[#0D1117] text-slate-400 border-slate-800 hover:text-slate-200"
                  }`}
                >
                  {acc === "all" ? "All" : acc}
                </button>
              ))}
            </div>

            {/* Clear Filters Button */}
            {(query || selectedCategory !== "all" || selectedDifficulty !== "all" || selectedAccess !== "all" || selectedType !== "all") && (
              <button
                onClick={resetFilters}
                className="text-cyan-400 hover:underline flex items-center space-x-1 ml-auto text-xs"
              >
                <X className="w-3.5 h-3.5" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Results Counter Header */}
        <div className="flex items-center justify-between text-xs font-mono text-slate-400">
          <span>Showing {filteredResources.length} OffSec Vault files</span>
          <span>View Mode: {viewMode.toUpperCase()}</span>
        </div>

        {/* Resource Items Display */}
        {filteredResources.length === 0 ? (
          <div className="bg-[#111827] border border-slate-800 rounded-2xl p-12 text-center space-y-4 font-mono">
            <p className="text-slate-400 text-sm">
              No OffSec notes or scripts found matching your filters.
            </p>
            <button
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        ) : viewMode === "tree" ? (
          <FileExplorerView resources={filteredResources} />
        ) : viewMode === "list" ? (
          <div className="space-y-3">
            {filteredResources.map((res) => (
              <VaultCard key={res.id} resource={res} viewMode="list" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((res) => (
              <VaultCard key={res.id} resource={res} viewMode="grid" />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
