"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GlobalPremiumBanner from "@/components/layout/GlobalPremiumBanner";
import VaultCard from "@/components/vault/VaultCard";
import SearchModal from "@/components/ui/SearchModal";
import { MOCK_RESOURCES } from "@/data/mockData";
import { Code, Terminal, FileCode, Search, Sparkles, Lock, ArrowRight, Download, Check, Copy } from "lucide-react";

export default function ToolsPage() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState("all");

  const toolResources = MOCK_RESOURCES.filter(
    (r) => r.type === "script" || r.type === "tool" || r.type === "cheatsheet"
  );

  const filteredTools = toolResources.filter((tool) => {
    if (selectedLang === "all") return true;
    return tool.tags.some((t) => t.toLowerCase() === selectedLang.toLowerCase());
  });

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <GlobalPremiumBanner />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Header */}
      <section className="pt-28 pb-12 bg-[#0D1117] border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center space-x-2 text-xs font-mono text-cyan-400">
            <Code className="w-4 h-4" />
            <span>cyberforge-vault://tools-and-scripts/</span>
          </div>

          <h1 className="text-3xl font-extrabold text-slate-100 font-heading">
            Custom OffSec Tools & Script Arsenal
          </h1>
          <p className="text-xs text-slate-400 font-mono max-w-3xl">
            Battle-tested Python recon suites, Bash multi-threaders, PowerShell download cradles, C# AMSI bypass harnesses & Go network scanners.
          </p>

          {/* Language Filter Bar */}
          <div className="flex flex-wrap items-center gap-2 pt-2 font-mono text-xs">
            {["all", "Python", "Bash", "PowerShell", "C#", "Impacket", "Rubeus"].map((lang) => (
              <button
                key={lang}
                onClick={() => setSelectedLang(lang)}
                className={`px-3 py-1.5 rounded-xl border transition-all ${
                  selectedLang === lang
                    ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 font-bold shadow-[0_0_12px_rgba(0,240,255,0.15)]"
                    : "bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200"
                }`}
              >
                {lang === "all" ? "All Languages" : lang}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Tools Body */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full space-y-8">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400">
          <span>Showing {filteredTools.length} Custom Scripts & Tools</span>
          <span>Updated Weekly</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <VaultCard key={tool.id} resource={tool} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
