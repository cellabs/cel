import React from "react";
import Link from "next/link";
import { Shield, Crosshair, Flame, ArrowRight, Check } from "lucide-react";

export default function PathCards() {
  const paths = [
    {
      title: "Beginner Path",
      level: "Level 1 - 2",
      icon: Shield,
      accent: "from-emerald-500/20 to-emerald-900/10 border-emerald-500/40 text-emerald-400",
      glow: "hover:shadow-[0_0_25px_rgba(16,185,129,0.2)]",
      desc: "Ideal for newcomers. Build solid foundations in Linux CLI, networking protocols, OSINT, and ethical frameworks.",
      features: ["8 Core Modules", "40+ Hours Content", "Hands-on Linux Labs"],
      href: "/roadmaps?level=1"
    },
    {
      title: "Intermediate Path",
      level: "Level 3 - 4",
      icon: Crosshair,
      accent: "from-cyan-500/20 to-cyan-900/10 border-cyan-500/40 text-cyan-400",
      glow: "hover:shadow-[0_0_25px_rgba(0,240,255,0.2)]",
      desc: "Dive into network scanning, web application vulnerabilities (OWASP Top 10), and Metasploit exploitation.",
      features: ["12 Advanced Modules", "60+ Hours Content", "Cloud VM Environments"],
      href: "/roadmaps?level=3"
    },
    {
      title: "Advanced Red Team",
      level: "Level 5 & Specializations",
      icon: Flame,
      accent: "from-purple-500/20 to-purple-900/10 border-purple-500/40 text-purple-400",
      glow: "hover:shadow-[0_0_25px_rgba(139,92,246,0.2)]",
      desc: "Dominate enterprise Active Directory domains, Kerberoasting, BloodHound graph pathing, and C2 operations.",
      features: ["15 Pro Modules", "80+ Hours Content", "AD Domain Takeover"],
      href: "/roadmaps?level=5"
    }
  ];

  return (
    <section className="py-20 bg-[#0A0E1A] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 font-heading mb-4">
            Your Structured Cybersecurity Journey
          </h2>
          <p className="text-sm md:text-base text-slate-400">
            Choose a guided level-based path tailored to your current experience and career goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {paths.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div
                key={idx}
                className={`group relative rounded-2xl p-6 bg-gradient-to-b ${p.accent} border bg-slate-900/80 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 ${p.glow} flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                      {p.level}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-100 font-heading mb-3">
                    {p.title}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-400 leading-relaxed mb-6">
                    {p.desc}
                  </p>

                  <ul className="space-y-2.5 mb-8 border-t border-slate-800/80 pt-4">
                    {p.features.map((f, fIdx) => (
                      <li key={fIdx} className="flex items-center space-x-2 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={p.href}
                  className="flex items-center justify-between w-full py-3 px-4 rounded-xl text-xs font-bold text-slate-200 bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 group-hover:border-cyan-500/50 transition-all"
                >
                  <span>Explore Path</span>
                  <ArrowRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
