"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GlobalPremiumBanner from "@/components/layout/GlobalPremiumBanner";
import SearchModal from "@/components/ui/SearchModal";
import { MOCK_PRICING_PLANS } from "@/data/mockData";
import { Lock, Check, X, Sparkles, Shield, ArrowRight, HelpCircle } from "lucide-react";

export default function PricingPage() {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <GlobalPremiumBanner />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Hero Header */}
      <section className="pt-32 pb-16 bg-[#0D1117] border-b border-slate-800/80 text-center space-y-4">
        <div className="max-w-4xl mx-auto px-4 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-mono font-bold">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>UNLOCK THE COMPLETE OFFSEC VAULT</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-100 font-heading tracking-tight">
            Simple, Transparent <span className="text-cyan-400">Vault Access</span>
          </h1>

          <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto">
            Choose the plan that fits your security research needs. Gain instant access to 540+ private notes, custom tools, and AD CS attack matrices.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {MOCK_PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative bg-[#111827] border rounded-3xl p-8 flex flex-col justify-between shadow-2xl transition-all duration-300 ${
                plan.isPopular
                  ? "border-cyan-500/60 shadow-[0_0_30px_rgba(0,240,255,0.15)] ring-1 ring-cyan-500/40 scale-105"
                  : "border-slate-800 hover:border-slate-700"
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 text-slate-950 font-mono font-bold text-[11px] uppercase tracking-wider shadow-lg">
                  MOST POPULAR PASS
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-slate-100 font-heading">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">{plan.description}</p>
                </div>

                <div className="flex items-baseline space-x-1 font-mono">
                  <span className="text-4xl font-extrabold text-slate-100">
                    {plan.price}
                  </span>
                  <span className="text-xs text-slate-400">{plan.period}</span>
                </div>

                <Link
                  href={plan.ctaLink}
                  className={`w-full flex items-center justify-center space-x-2 py-3.5 rounded-xl font-bold text-xs transition-all ${
                    plan.isPopular
                      ? "text-slate-950 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-300 hover:opacity-90 shadow-[0_0_20px_rgba(0,240,255,0.3)]"
                      : "text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700"
                  }`}
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="space-y-3 pt-4 border-t border-slate-800/80">
                  <span className="text-xs font-mono font-bold uppercase text-slate-400">
                    Included Benefits:
                  </span>
                  <ul className="space-y-2 text-xs">
                    {plan.features.map((feat, i) => (
                      <li key={i} className="flex items-start space-x-2 text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                    {plan.disabledFeatures.map((feat, i) => (
                      <li key={i} className="flex items-start space-x-2 text-slate-600 line-through">
                        <X className="w-4 h-4 text-slate-700 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto space-y-8 pt-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold font-heading text-slate-100">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-slate-400 font-mono">
              Everything you need to know about CyberForge Vault Pass.
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 space-y-2">
              <h4 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
                <HelpCircle className="w-4 h-4 text-cyan-400" />
                <span>What is included in the Vault Pass?</span>
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed pl-6">
                Vault Pass unlocks all 540+ resources including non-public pentesting notes, compilable C# EDR bypass harnesses, Python recon scripts, Active Directory CS attack matrices, and deduplicated fuzzing wordlist packages.
              </p>
            </div>

            <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 space-y-2">
              <h4 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
                <HelpCircle className="w-4 h-4 text-cyan-400" />
                <span>How often are new OffSec notes & scripts added?</span>
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed pl-6">
                We update the vault weekly with fresh research, newly discovered privilege escalation paths, updated AMSI/ETW bypass snippets, and real-world anonymized engagement writeups.
              </p>
            </div>

            <div className="bg-[#111827] border border-slate-800 rounded-2xl p-5 space-y-2">
              <h4 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
                <HelpCircle className="w-4 h-4 text-cyan-400" />
                <span>Can I cancel my subscription at any time?</span>
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed pl-6">
                Yes, you can cancel anytime from your profile settings without any hidden fees or lock-ins.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
