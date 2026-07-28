import React from "react";
import Link from "next/link";
import { Check, X, Sparkles, ArrowRight } from "lucide-react";

export default function PricingMini({ onOpenPremium }) {
  return (
    <section className="py-20 bg-[#070a14] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
            ACCESSIBLE ETHICAL LEARNING
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 font-heading mt-2">
            Free vs Pro Comparison
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Free Tier Card */}
          <div className="rounded-2xl p-8 bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">FREE PLAN</span>
              <h3 className="text-2xl font-bold text-slate-100 font-heading mt-1 mb-2">$0 / forever</h3>
              <p className="text-xs text-slate-400 mb-6">Perfect for beginners starting their journey in ethical hacking.</p>

              <ul className="space-y-3 text-xs text-slate-300 mb-8 border-t border-slate-800 pt-6">
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>20+ Foundational Courses & Text Tutorials</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Level 1 & 2 Roadmap Access</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Public Community Forum Access</span>
                </li>
                <li className="flex items-center space-x-2.5 text-slate-500">
                  <X className="w-4 h-4 text-red-400 shrink-0" />
                  <span>Browser Cloud Target VMs (Active Directory)</span>
                </li>
                <li className="flex items-center space-x-2.5 text-slate-500">
                  <X className="w-4 h-4 text-red-400 shrink-0" />
                  <span>Official Certificates of Completion</span>
                </li>
              </ul>
            </div>

            <Link
              href="/courses"
              className="w-full py-3 rounded-xl text-center text-xs font-bold text-slate-200 bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              Start Free Learning
            </Link>
          </div>

          {/* Pro Tier Card */}
          <div className="relative rounded-2xl p-8 bg-gradient-to-b from-slate-900 via-[#111827] to-slate-900 border-2 border-amber-500/50 shadow-[0_0_30px_rgba(245,158,11,0.15)] flex flex-col justify-between">
            <div className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-bold text-[10px] tracking-wider uppercase font-mono shadow">
              MOST POPULAR
            </div>

            <div>
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 fill-current" />
                <span>CYBERFORGE PRO</span>
              </span>
              <h3 className="text-2xl font-bold text-slate-100 font-heading mt-1 mb-2">
                $149 <span className="text-xs font-normal text-slate-400">/ year</span>
              </h3>
              <p className="text-xs text-slate-400 mb-6">Full mastery track for aspiring penetration testers & red teamers.</p>

              <ul className="space-y-3 text-xs text-slate-200 mb-8 border-t border-slate-800 pt-6">
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Unlimited Access to ALL 120+ Courses & Video Walkthroughs</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Full Active Directory & Cloud VM Instances</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Complete Level 1-5 Roadmaps & Specializations</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Official Verifiable Completion Certificates</span>
                </li>
                <li className="flex items-center space-x-2.5">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Ad-Free Experience & Priority Instructor Chat</span>
                </li>
              </ul>
            </div>

            <button
              onClick={onOpenPremium}
              className="w-full py-3 rounded-xl text-center text-xs font-bold text-slate-950 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)]"
            >
              Start 7-Day Free Trial ✨
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
