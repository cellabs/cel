"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GlobalPremiumBanner from "@/components/layout/GlobalPremiumBanner";
import SearchModal from "@/components/ui/SearchModal";
import { MOCK_CATEGORIES, MOCK_RESOURCES } from "@/data/mockData";
import {
  Globe,
  Shield,
  Terminal,
  Monitor,
  Zap,
  Cloud,
  Sparkles,
  Code,
  FileText,
  Cpu,
  ArrowRight,
  FolderTree,
  Smartphone,
  BookOpen
} from "lucide-react";

export default function CategoriesPage() {
  const [searchOpen, setSearchOpen] = useState(false);

  const categoryIcons = {
    "Globe": Globe,
    "ShieldAlert": Shield,
    "Terminal": Terminal,
    "Monitor": Monitor,
    "Network": Zap,
    "Cloud": Cloud,
    "Zap": Sparkles,
    "Code": Code,
    "FileText": FileText,
    "Cpu": Cpu,
    "Smartphone": Smartphone,
    "BookOpen": BookOpen
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <GlobalPremiumBanner />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Header */}
      <section className="pt-28 pb-12 bg-[#0D1117] border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400">
            <FolderTree className="w-4 h-4" />
            <span>cyberforge-vault://categories/</span>
          </div>

          <h1 className="text-3xl font-extrabold text-slate-100 font-heading">
            OffSec Knowledge Categories
          </h1>
          <p className="text-xs text-slate-400 font-mono max-w-2xl">
            Browse our 12 specialized offensive security topics ranging from Active Directory Kerberos exploitation to Red Team EDR evasion memory harnesses.
          </p>
        </div>
      </section>

      {/* Main Categories Catalog */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_CATEGORIES.map((cat) => {
            const IconComp = categoryIcons[cat.icon] || FileText;
            const categoryResourcesCount = MOCK_RESOURCES.filter(
              (r) => r.categorySlug === cat.slug
            ).length;

            return (
              <div
                key={cat.id}
                className="group relative bg-[#111827] hover:bg-[#162032] border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 transition-all duration-300 space-y-4 shadow-xl flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center border"
                      style={{
                        backgroundColor: `${cat.color}15`,
                        borderColor: `${cat.color}40`,
                        color: cat.color,
                      }}
                    >
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
                      {cat.count} files
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                    {cat.name}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-500">
                    {categoryResourcesCount} featured items
                  </span>

                  <Link
                    href={`/vault?category=${cat.slug}`}
                    className="flex items-center space-x-1 text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>Inspect Category</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
