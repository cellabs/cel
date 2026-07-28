"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GlobalPremiumBanner from "@/components/layout/GlobalPremiumBanner";
import SearchModal from "@/components/ui/SearchModal";
import { MOCK_PREMIUM_FEATURES } from "@/data/mockData";
import { Lock, Sparkles, CheckCircle2, ArrowRight, Shield, Code, Terminal, Zap, FileText } from "lucide-react";

export default function PremiumPage() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <GlobalPremiumBanner />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Hero */}
      <section className="pt-32 pb-20 bg-[#0D1117] border-b border-slate-800/80 text-center space-y-6">
        <div className="max-w-4xl mx-auto px-4 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-mono font-bold shadow-[0_0_15px_rgba(139,92,246,0.2)]">
            <Lock className="w-3.5 h-3.5 text-purple-400" />
            <span>OFFSEC KNOWLEDGE VAULT PASS</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-100 font-heading tracking-tight">
            Gain Access to the Entire <br />
            <span className="bg-gradient-to-r from-cyan-400 via-purple-300 to-cyan-300 bg-clip-text text-transparent">
              Offensive Security Vault
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Stop searching scattered forums or outdated gists. Unlock battle-tested Kerberos Cypher queries, AMSI/ETW memory patching harnesses, and custom Python recon suites.
          </p>

          <div className="pt-4 flex justify-center">
            <Link
              href="/pricing"
              className="px-8 py-3.5 rounded-xl font-bold text-sm text-slate-950 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-300 hover:opacity-90 shadow-[0_0_25px_rgba(0,240,255,0.3)] transition-all flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4 fill-current" />
              <span>Unlock Vault Pass ($19/mo)</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Premium Vault Features Grid */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full space-y-16">
        <div className="space-y-4 text-center">
          <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider">
            Curated OffSec Assets
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-heading">
            What You Get Inside Premium Vault
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_PREMIUM_FEATURES.map((feat, i) => (
            <div
              key={i}
              className="bg-[#111827] border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 space-y-3 shadow-xl transition-all"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-100">{feat.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>

        {/* Free vs Premium Breakdown Table */}
        <div className="bg-[#111827] border border-slate-800 rounded-3xl p-8 space-y-8 shadow-2xl">
          <div className="text-center space-y-2">
            <h3 className="text-xl font-bold text-slate-100 font-heading">
              Free Access vs Premium Vault Pass
            </h3>
            <p className="text-xs text-slate-400 font-mono">
              Compare capabilities side by side.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="pb-4 font-bold">Feature / Resource</th>
                  <th className="pb-4 font-bold text-center">Free Tier</th>
                  <th className="pb-4 font-bold text-center text-cyan-400">Premium Vault Pass</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                <tr>
                  <td className="py-4">Public Notes & Cheatsheets</td>
                  <td className="py-4 text-center text-emerald-400 font-bold">120+ Notes</td>
                  <td className="py-4 text-center text-cyan-400 font-bold">All 540+ Notes</td>
                </tr>
                <tr>
                  <td className="py-4">Custom Python / C# / Bash Tools</td>
                  <td className="py-4 text-center text-slate-500">Basic Snippets</td>
                  <td className="py-4 text-center text-cyan-400 font-bold">Full Compilable Code</td>
                </tr>
                <tr>
                  <td className="py-4">Active Directory CS (ESC1-ESC8) Matrix</td>
                  <td className="py-4 text-center text-slate-500">Locked</td>
                  <td className="py-4 text-center text-emerald-400 font-bold">Full Access</td>
                </tr>
                <tr>
                  <td className="py-4">AMSI & ETW Patching Memory Notes</td>
                  <td className="py-4 text-center text-slate-500">Locked</td>
                  <td className="py-4 text-center text-emerald-400 font-bold">Full Access</td>
                </tr>
                <tr>
                  <td className="py-4">Custom Fuzzing & Wordlist Bundles</td>
                  <td className="py-4 text-center text-slate-500">Standard SecLists</td>
                  <td className="py-4 text-center text-cyan-400 font-bold">Curated Tarball Packages</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="text-center pt-4">
            <Link
              href="/pricing"
              className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-xl font-bold text-xs text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all"
            >
              <span>Upgrade to Vault Pass Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
