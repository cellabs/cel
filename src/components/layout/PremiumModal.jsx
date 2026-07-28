"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Check, X, Lock, Shield, ArrowRight } from "lucide-react";

export default function PremiumModal({ isOpen, onClose }) {
  const [billingCycle, setBillingCycle] = useState("annual");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-[#111827] border border-cyan-500/40 rounded-3xl shadow-[0_0_50px_rgba(0,240,255,0.15)] overflow-hidden">
        {/* Top Gradient Bar */}
        <div className="h-2 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-300" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 md:p-8 text-center space-y-6">
          {/* Header Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs font-mono font-bold">
            <Lock className="w-3.5 h-3.5 text-purple-400" />
            <span>OFFSEC VAULT PASS</span>
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl md:text-3xl font-extrabold text-slate-100 font-heading">
              Unlock All 540+ OffSec Notes & Custom Tools
            </h3>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Get immediate access to non-public Active Directory CS attack matrices, AMSI/ETW bypass memory scripts, and custom Python recon suites.
            </p>
          </div>

          {/* Billing Switcher */}
          <div className="inline-flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800 font-mono text-xs">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-1.5 rounded-lg font-bold transition-all ${
                billingCycle === "monthly"
                  ? "bg-cyan-500 text-slate-950 shadow"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Monthly ($19/mo)
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-4 py-1.5 rounded-lg font-bold transition-all flex items-center space-x-1 ${
                billingCycle === "annual"
                  ? "bg-cyan-500 text-slate-950 shadow"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <span>Annual ($149/yr)</span>
              <span className="text-[10px] bg-slate-950 text-cyan-300 px-1.5 py-0.5 rounded font-mono">
                Save 35%
              </span>
            </button>
          </div>

          {/* Features checklist */}
          <div className="space-y-2.5 text-left text-xs text-slate-300 font-mono">
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Full unlock of 540+ OffSec notes, cheatsheets & scripts</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Compilable C# EDR bypass & memory patching harnesses</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Active Directory CS (ESC1-ESC8) attack vectors</span>
            </div>
            <div className="flex items-center space-x-2">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Weekly updates with new real-world research & zero-day snippets</span>
            </div>
          </div>

          {/* CTA button */}
          <Link
            href="/pricing"
            onClick={onClose}
            className="w-full flex items-center justify-center space-x-2 py-3.5 rounded-xl font-bold text-xs text-slate-950 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-300 hover:opacity-90 shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all"
          >
            <span>Get Vault Pass Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
