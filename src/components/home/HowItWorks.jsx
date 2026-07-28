import React from "react";
import { Compass, Terminal, Trophy } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Choose Your Roadmap",
      icon: Compass,
      desc: "Select a guided level path based on your current skill level — from Linux CLI fundamentals to Active Directory takeover.",
    },
    {
      num: "02",
      title: "Learn & Attack Labs",
      icon: Terminal,
      desc: "Follow interactive text & video walkthroughs, then launch browser-based target VMs to execute real exploits.",
    },
    {
      num: "03",
      title: "Earn Certificates & Level Up",
      icon: Trophy,
      desc: "Capture target flags, accumulate XP points, unlock specializations, and earn verifiable red team credentials.",
    },
  ];

  return (
    <section className="py-20 bg-[#0A0E1A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
            THE METHODOLOGY
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 font-heading mt-2">
            How CyberForge Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="relative rounded-2xl p-6 bg-slate-900/60 border border-slate-800 hover:border-cyan-500/30 transition-all flex flex-col items-center text-center"
              >
                {/* Step Circle */}
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 font-extrabold font-mono text-lg mb-6 shadow-[0_0_15px_rgba(0,240,255,0.15)]">
                  <Icon className="w-7 h-7 text-cyan-400" />
                </div>

                <span className="text-xs font-mono font-bold text-slate-500 mb-1">STEP {step.num}</span>
                <h3 className="text-xl font-bold text-slate-100 font-heading mb-3">
                  {step.title}
                </h3>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
