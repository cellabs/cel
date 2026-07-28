"use client";

import React, { useState } from "react";
import Link from "next/link";
import Terminal from "@/components/ui/Terminal";
import { Lock, Mail, ArrowRight, Shield, Check } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const sampleTerminal = `# CyberForge Authentication Module
$ ssh user@cyberforge.internal
Authenticating user identity...
Session key generated: 0x8F92A1B
Access granted. Welcome back operator.`;

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-slate-100 flex font-body">
      {/* Left Visual Panel (Desktop) */}
      <div className="hidden lg:flex w-1/2 bg-[#070a14] border-r border-slate-800/80 p-12 flex-col justify-between relative overflow-hidden">
        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center space-x-2 text-cyan-400 font-extrabold font-heading text-xl">
            <Shield className="w-6 h-6 text-cyan-400" />
            <span>CyberForge</span>
          </Link>
          <h2 className="text-3xl font-extrabold font-heading text-slate-100 mt-8 mb-3">
            Welcome back to the Red Team Terminal
          </h2>
          <p className="text-xs text-slate-400 max-w-md leading-relaxed">
            Access your active target lab instances, course progress bookmarks, and certification path trackers.
          </p>
        </div>

        <div className="relative z-10 max-w-md my-auto">
          <Terminal title="auth_session.sh" code={sampleTerminal} language="bash" />
        </div>

        <div className="relative z-10 text-[11px] font-mono text-slate-500">
          CYBERFORGE ENCRYPTED AUTHENTICATION PLATFORM v3.2
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-6">
          <div>
            <Link href="/" className="lg:hidden inline-flex items-center space-x-2 text-cyan-400 font-extrabold font-heading text-lg mb-6">
              <Shield className="w-5 h-5 text-cyan-400" />
              <span>CyberForge</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-100 mb-2">Log In</h1>
            <p className="text-xs text-slate-400">Enter your credentials to access your CyberForge account.</p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <div>
              <label className="text-xs font-mono text-slate-300 font-bold block mb-1.5">EMAIL ADDRESS</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="operator@cyberforge.io"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-mono text-slate-300 font-bold">PASSWORD</label>
                <Link href="/auth/forgot-password" className="text-xs text-cyan-400 hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>
            </div>

            <Link
              href="/dashboard"
              className="w-full py-3 rounded-xl font-bold text-xs text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(0,240,255,0.2)] block text-center"
            >
              <span>Log In to Terminal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </form>

          <div className="pt-4 border-t border-slate-800 text-center text-xs text-slate-400">
            Don&apos;t have an account?{" "}
            <Link href="/auth/signup" className="text-cyan-400 font-bold hover:underline">
              Sign Up Free
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
