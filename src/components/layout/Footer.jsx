import React from "react";
import Link from "next/link";
import { Terminal, Shield, Lock, ExternalLink, Code, FileCode } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#070a14] border-t border-slate-800/80 text-slate-400 text-sm mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
                <Terminal className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-extrabold text-xl text-slate-100 tracking-tight">
                  CyberForge <span className="text-cyan-400">Vault</span>
                </span>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                  Curated OffSec Knowledge
                </span>
              </div>
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              A private, curated knowledge bank featuring personal pentesting notes, custom scripts, Active Directory attack matrices, payload polyglots, and real-world OffSec research.
            </p>

            <div className="flex items-center space-x-3 text-slate-400">
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:text-cyan-400 transition-colors">
                <Code className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:text-cyan-400 transition-colors">
                <FileCode className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:text-cyan-400 transition-colors">
                <Shield className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 1: Vault Collections */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200 mb-4">
              Vault Resources
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/vault" className="hover:text-cyan-400 transition-colors">Vault Explorer</Link></li>
              <li><Link href="/categories" className="hover:text-cyan-400 transition-colors">Categories Catalog</Link></li>
              <li><Link href="/tools" className="hover:text-cyan-400 transition-colors">Custom Scripts & Tools</Link></li>
              <li><Link href="/vault?type=cheatsheet" className="hover:text-cyan-400 transition-colors">Cheat Sheets & One-Liners</Link></li>
              <li><Link href="/vault?type=payload" className="hover:text-cyan-400 transition-colors">Payloads & Polyglots</Link></li>
            </ul>
          </div>

          {/* Col 2: Top Topics */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200 mb-4">
              OffSec Topics
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/categories/active-directory" className="hover:text-cyan-400 transition-colors">Active Directory & Kerberos</Link></li>
              <li><Link href="/categories/web-app" className="hover:text-cyan-400 transition-colors">Web App & API Pentesting</Link></li>
              <li><Link href="/categories/linux-privesc" className="hover:text-cyan-400 transition-colors">Linux Privilege Escalation</Link></li>
              <li><Link href="/categories/red-team" className="hover:text-cyan-400 transition-colors">Red Team & EDR Evasion</Link></li>
              <li><Link href="/categories/cloud-security" className="hover:text-cyan-400 transition-colors">AWS / Azure IAM Pentesting</Link></li>
            </ul>
          </div>

          {/* Col 3: Premium Access */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200 mb-4">
              Vault Pass & Legal
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/pricing" className="text-cyan-400 font-bold hover:underline flex items-center space-x-1"><Lock className="w-3 h-3" /><span>Get Vault Pass</span></Link></li>
              <li><Link href="/premium" className="hover:text-cyan-400 transition-colors">Why Premium</Link></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Responsible Disclosure</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Terms of Vault Use</a></li>
              <li><a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800/80 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 font-mono">
          <p>© {new Date().getFullYear()} CyberForge OffSec Knowledge Vault. All research, scripts & notes curated for authorized engagements.</p>
          <p className="mt-2 md:mt-0 flex items-center space-x-1">
            <span>Built for</span>
            <Shield className="w-3.5 h-3.5 text-cyan-400 mx-1" />
            <span>Ethical Hackers & Red Teamers</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
