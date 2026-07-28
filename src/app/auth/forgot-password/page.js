"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, ArrowRight, Shield, CheckCircle2 } from "lucide-react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-slate-100 flex items-center justify-center p-6 font-body">
      <div className="w-full max-w-md bg-[#111827] border border-slate-800 p-8 rounded-2xl shadow-2xl space-y-6">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center space-x-2 text-cyan-400 font-extrabold font-heading text-lg mb-4">
            <Shield className="w-5 h-5 text-cyan-400" />
            <span>CyberForge</span>
          </Link>
          <h1 className="text-2xl font-bold font-heading text-slate-100 mb-2">Reset Password</h1>
          <p className="text-xs text-slate-400">Enter your email address to receive password reset instructions.</p>
        </div>

        {!submitted ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="space-y-4"
          >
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

            <button
              type="submit"
              className="w-full py-3 rounded-xl font-bold text-xs text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors flex items-center justify-center space-x-2 shadow-[0_0_20px_rgba(0,240,255,0.2)]"
            >
              <span>Send Reset Link</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <h4 className="text-sm font-bold text-emerald-300">Reset Email Sent</h4>
            <p className="text-xs text-slate-300">
              We sent password reset instructions to <span className="font-mono text-cyan-400">{email}</span>. Please check your inbox.
            </p>
          </div>
        )}

        <div className="pt-4 border-t border-slate-800 text-center text-xs text-slate-400">
          Remember your password?{" "}
          <Link href="/auth/login" className="text-cyan-400 font-bold hover:underline">
            Log In
          </Link>
        </div>
      </div>
    </div>
  );
}
