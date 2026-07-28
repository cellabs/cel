"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GlobalPremiumBanner from "@/components/layout/GlobalPremiumBanner";
import VaultCard from "@/components/vault/VaultCard";
import SearchModal from "@/components/ui/SearchModal";
import {
  MOCK_CATEGORIES,
  MOCK_RESOURCES,
  VAULT_STATS,
  MOCK_PREMIUM_FEATURES,
  MOCK_TESTIMONIALS,
  MOCK_PRICING_PLANS
} from "@/data/mockData";
import {
  Terminal,
  Shield,
  Search,
  Lock,
  ArrowRight,
  Code,
  Zap,
  Sparkles,
  CheckCircle2,
  FolderTree,
  FileText,
  Cpu,
  Globe,
  Monitor,
  Cloud,
  ChevronRight,
  Download
} from "lucide-react";

export default function HomePage() {
  const [searchOpen, setSearchOpen] = useState(false);

  const featuredResources = MOCK_RESOURCES.slice(0, 6);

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
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Global Top Banner */}
      <GlobalPremiumBanner />

      {/* Navbar */}
      <Navbar onOpenSearch={() => setSearchOpen(true)} />

      {/* Search Modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Main Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden border-b border-slate-800/60">
        {/* Background Grid & Cyber Glow Ambient */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-cyan-500/10 via-purple-600/15 to-transparent blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold tracking-wide shadow-[0_0_15px_rgba(0,240,255,0.15)] animate-in fade-in slide-in-from-bottom-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>540+ OFFSEC NOTES & CUSTOM SCRIPTS VAULT</span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-100 font-heading tracking-tight max-w-5xl mx-auto leading-[1.15]">
            Modern Premium <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-cyan-400 via-purple-300 to-cyan-300 bg-clip-text text-transparent">
              Offensive Security Vault
            </span>
          </h1>

          {/* Required Tagline Line */}
          <p className="text-base sm:text-lg md:text-xl text-slate-300 font-medium max-w-3xl mx-auto leading-relaxed">
            &quot;Curated Offensive Security Knowledge. Built from Real Engagements, Research, and Years of Practical Experience.&quot;
          </p>

          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl mx-auto font-mono">
            Personal pentesting notes, custom Python & C# scripts, Active Directory attack matrices, payload polyglots, and EDR bypass research.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/vault"
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-7 py-3.5 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-cyan-300 hover:from-cyan-300 hover:to-cyan-200 shadow-[0_0_25px_rgba(0,240,255,0.3)] transition-all transform hover:scale-[1.02]"
            >
              <FolderTree className="w-4 h-4" />
              <span>Explore Vault Explorer</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/pricing"
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-7 py-3.5 rounded-xl font-bold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-purple-500/50 shadow-xl transition-all"
            >
              <Lock className="w-4 h-4 text-purple-400" />
              <span>Get Premium Pass</span>
            </Link>
          </div>

          {/* Live Search Trigger Bar */}
          <div className="max-w-2xl mx-auto pt-4">
            <button
              onClick={() => setSearchOpen(true)}
              className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl bg-[#111827]/90 border border-slate-800 hover:border-cyan-500/50 text-slate-400 hover:text-slate-200 shadow-2xl transition-all text-xs font-mono group"
            >
              <div className="flex items-center space-x-3">
                <Search className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                <span>Search 540+ notes, scripts, Kerberos queries, payloads...</span>
              </div>
              <kbd className="px-2 py-0.5 text-[10px] text-slate-500 bg-slate-800 rounded border border-slate-700">
                ⌘K
              </kbd>
            </button>
          </div>
        </div>
      </section>

      {/* Metrics Bar */}
      <section className="bg-[#0D1117] border-b border-slate-800/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center font-mono">
            <div className="space-y-1">
              <div className="text-2xl md:text-3xl font-extrabold text-cyan-400">
                {VAULT_STATS.totalResources}
              </div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">
                Curated Notes & Writeups
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl md:text-3xl font-extrabold text-purple-400">
                {VAULT_STATS.customTools}
              </div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">
                Custom Tools & Scripts
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl md:text-3xl font-extrabold text-emerald-400">
                {VAULT_STATS.payloadsCount}
              </div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">
                Payload Polyglots
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-2xl md:text-3xl font-extrabold text-amber-400">
                {VAULT_STATS.activeCategories}
              </div>
              <div className="text-xs text-slate-400 uppercase tracking-wider">
                OffSec Categories
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Categories Grid */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
              Structured OffSec Vault
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-heading mt-1">
              Browse Vault Categories
            </h2>
          </div>
          <Link
            href="/categories"
            className="flex items-center space-x-1.5 text-xs font-mono font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MOCK_CATEGORIES.slice(0, 6).map((cat) => {
            const IconComp = categoryIcons[cat.icon] || FileText;
            return (
              <Link
                key={cat.id}
                href={`/vault?category=${cat.slug}`}
                className="group relative bg-[#111827] hover:bg-[#162032] border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 transition-all duration-300 space-y-3 shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center border"
                    style={{
                      backgroundColor: `${cat.color}15`,
                      borderColor: `${cat.color}40`,
                      color: cat.color,
                    }}
                  >
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-slate-500 bg-slate-900 px-2.5 py-1 rounded-full border border-slate-800">
                    {cat.count} files
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                  {cat.name}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                  {cat.description}
                </p>

                <div className="pt-2 flex items-center text-xs font-mono font-bold text-slate-500 group-hover:text-cyan-400 transition-colors">
                  <span>Explore category</span>
                  <ChevronRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Resources Section */}
      <section className="py-16 md:py-24 bg-[#080C16] border-y border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-purple-400">
                Curated OffSec Content
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-heading mt-1">
                Featured Knowledge & Custom Scripts
              </h2>
            </div>
            <Link
              href="/vault"
              className="flex items-center space-x-1.5 text-xs font-mono font-bold text-purple-400 hover:text-purple-300 transition-colors"
            >
              <span>Explore All 540+ Items</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredResources.map((res) => (
              <VaultCard key={res.id} resource={res} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Premium / Premium Collection Showcase */}
      <section className="py-20 md:py-28 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="bg-gradient-to-br from-[#111827] via-[#161F33] to-[#0D1117] border border-cyan-500/30 rounded-3xl p-8 md:p-12 shadow-2xl relative">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-mono font-bold">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>VAULT PASS ADVANTAGE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 font-heading">
              Why Upgrade to <span className="text-cyan-400">CyberForge Vault Pass</span>?
            </h2>

            <p className="text-slate-300 text-sm md:text-base leading-relaxed">
              Get full access to non-public pentesting notes, private research writeups, compilable C# AMSI/ETW bypass code, AD CS attack templates, and deduplicated fuzzing dictionaries.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {MOCK_PREMIUM_FEATURES.map((feat, i) => (
                <div key={i} className="flex items-start space-x-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-100">{feat.title}</h4>
                    <p className="text-[11px] text-slate-400 leading-normal">{feat.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/pricing"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-slate-950 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-300 hover:opacity-90 shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all text-center text-sm"
              >
                Get Premium Pass Now
              </Link>
              <Link
                href="/premium"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl text-xs font-mono font-bold text-slate-300 hover:text-white bg-slate-900 border border-slate-800 text-center"
              >
                Compare Free vs Premium
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-[#080C16] border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
              Trusted By Pentesters & Red Teamers
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-heading">
              Endorsed by Security Professionals
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MOCK_TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-[#111827] border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl flex flex-col justify-between"
              >
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed italic">
                  &quot;{t.quote}&quot;
                </p>

                <div className="flex items-center space-x-3 pt-2 border-t border-slate-800/80">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-xl object-cover border border-cyan-500/30"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-slate-100">{t.name}</h4>
                    <p className="text-[10px] font-mono text-cyan-400">{t.role} • {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
