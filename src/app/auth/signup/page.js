"use client";

import React, { useState } from "react";
import Link from "next/link";
import Terminal from "@/components/ui/Terminal";
import { Lock, Mail, User, ArrowRight, Shield, Check } from "lucide-react";

export default function SignUpPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const getPasswordStrength = () => {
    if (!password) return { label: "None", score: 0, color: "bg-slate-800" };
    if (password.length < 6) return { label: "Weak", score: 33, color: "bg-red-500" };
    if (password.length < 10) return { label: "Medium", score: 66, color: "bg-amber-400" };
    return { label: "Strong", score: 100, color: "bg-emerald-400" };
  };

  const strength = getPasswordStrength();

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-slate-100 flex font-body">
      {/* Left Visual Panel */}
      <div className="hidden lg:flex w-1/2 bg-[#070a14] border-r border-slate-800/80 p-12 flex-col justify-between relative overflow-hidden">
        <div className="relative z-10">
          <Link href="/" className="inline-flex items-center space-x-2 text-cyan-400 font-extrabold font-heading text-xl">
            <Shield className="w-6 h-6 text-cyan-400" />
            <span>CyberForge</span>
          </Link>
          <h2 className="text-3xl font-extrabold font-heading text-slate-100 mt-8 mb-3">
            Start Your Ethical Hacking Journey
          </h2>
          <p className="text-xs text-slate-400 max-w-md leading-relaxed">
            Create your free account to access foundational courses, interactive lab instances, and career roadmaps.
          </p>
        </div>

        <div className="relative z-10 max-w-md my-auto">
          <div className="p-6 rounded-2xl bg-[#111827] border border-slate-800 space-y-3 text-xs">
            <h4 className="font-bold text-slate-100 font-heading">What you get with CyberForge:</h4>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Access to 20+ Free Foundational Courses</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Interactive Browser-Based Terminal Labs</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Structured Career Roadmaps & Progress Badges</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="relative z-10 text-[11px] font-mono text-slate-500">
          CYBERFORGE ENCRYPTED REGISTRATION v3.2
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
            <h1 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-100 mb-2">Create Free Account</h1>
            <p className="text-xs text-slate-400">Join over 50,000 security researchers and penetration testers.</p>
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            <div>
              <label className="text-xs font-mono text-slate-300 font-bold block mb-1.5">FULL NAME</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>
            </div>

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
              <label className="text-xs font-mono text-slate-300 font-bold block mb-1.5">CREATE PASSWORD</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-xs text-slate-100 focus:outline-none focus:border-cyan-500"
                  required
                />
              </div>

              {/* Password Strength Meter */}
              {password && (
                <div className="mt-2 space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-mono">
                    <span className="text-slate-400">Password Strength:</span>
                    <span className="text-slate-200 font-bold">{strength.label}</span>
                  </div>
                  <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className={`h-full ${strength.color} transition-all duration-300`} style={{ width: `${strength.score}%` }} />
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/dashboard"
              className="w-full py-3 rounded-xl font-bold text-xs text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(0,240,255,0.2)] block text-center"
            >
              <span>Create Free Account</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </form>

          <div className="pt-4 border-t border-slate-800 text-center text-xs text-slate-400">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-cyan-400 font-bold hover:underline">
              Log In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
