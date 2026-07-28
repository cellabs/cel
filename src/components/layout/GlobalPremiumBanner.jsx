import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, X, Lock } from "lucide-react";

export default function GlobalPremiumBanner({ isPremium = false }) {
  const [dismissed, setDismissed] = useState(false);

  if (isPremium || dismissed) return null;

  return (
    <div className="bg-gradient-to-r from-cyan-950 via-slate-900 to-purple-950 border-b border-cyan-500/30 text-xs py-2 px-4 relative z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center space-x-2 text-slate-200 overflow-hidden">
          <span className="flex items-center space-x-1 px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono font-bold text-[10px] uppercase border border-cyan-500/40 shrink-0">
            <Lock className="w-3 h-3 text-cyan-400" />
            <span>Vault Pass</span>
          </span>
          <p className="truncate text-slate-300">
            <span className="text-white font-medium">Unlock 500+ Premium OffSec Resources</span>
            <span className="hidden sm:inline text-slate-400"> — Access private research, custom Python/C# tools, and AD CS attack paths.</span>
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <Link
            href="/pricing"
            className="flex items-center space-x-1 font-mono font-bold text-cyan-400 hover:text-cyan-300 transition-colors group"
          >
            <span>Upgrade Now</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
          <button
            onClick={() => setDismissed(true)}
            className="text-slate-500 hover:text-slate-300 p-1 transition-colors"
            aria-label="Close banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
