"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { Terminal, Shield, ArrowRight, Flame, Sparkles, ChevronDown } from "lucide-react";

export default function ParticleHero({ onOpenPremium }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particle nodes
    const numParticles = Math.min(Math.floor(width / 18), 70);
    const particles = Array.from({ length: numParticles }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: Math.random() * 1.8 + 1,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw particle connections
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        // Draw node
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(0, 240, 255, 0.6)";
        ctx.fill();

        // Connect nearby nodes
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${0.2 * (1 - dist / 130)})`;
            ctx.strokeWidth = 1;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center items-center pt-24 pb-16 overflow-hidden bg-[#0A0E1A]">
      {/* Background HTML5 Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none opacity-40 z-0" />

      {/* Radial Neon Pulse Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-500/15 via-purple-600/10 to-transparent rounded-full blur-3xl pointer-events-none z-0" />

      {/* Cyber Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      {/* Main Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center flex flex-col items-center">
        {/* Trust Pill Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/40 shadow-[0_0_15px_rgba(0,240,255,0.2)] mb-8 animate-in fade-in slide-in-from-bottom-3 duration-500">
          <Flame className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
          <span className="text-xs font-bold text-slate-200 tracking-wider uppercase">
            TRUSTED BY 50K+ ETHICAL HACKERS
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-100 font-heading tracking-tight leading-[1.1] mb-6">
          Master Ethical Hacking. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-300 to-purple-400 drop-shadow-[0_0_25px_rgba(0,240,255,0.3)]">
            From Zero to Red Team.
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="text-base sm:text-xl text-slate-300 max-w-2xl font-normal leading-relaxed mb-10">
          Level-based structured tracks, browser-based cloud virtual labs, and real Active Directory domain exploits designed by industry security researchers.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-16">
          <Link
            href="/courses"
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-slate-950 font-bold text-base bg-gradient-to-r from-cyan-400 via-cyan-300 to-purple-400 hover:opacity-95 shadow-[0_0_30px_rgba(0,240,255,0.35)] transition-all transform hover:scale-[1.02] flex items-center justify-center space-x-2"
          >
            <span>Start Learning Free</span>
            <ArrowRight className="w-5 h-5" />
          </Link>

          <Link
            href="/roadmaps"
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-slate-200 font-semibold text-base bg-slate-900/80 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 transition-all flex items-center justify-center space-x-2"
          >
            <Shield className="w-5 h-5 text-cyan-400" />
            <span>View Roadmaps</span>
          </Link>
        </div>

        {/* Trust Certifications Bar */}
        <div className="pt-8 border-t border-slate-800/80 w-full max-w-3xl">
          <p className="text-[11px] font-mono uppercase tracking-widest text-slate-500 mb-4">
            ALIGNMENT WITH INDUSTRY CERTIFICATIONS
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 opacity-70 grayscale hover:grayscale-0 transition-all">
            <span className="text-xs md:text-sm font-bold font-mono text-slate-300 border border-slate-700/80 px-3 py-1 rounded bg-slate-900/60">
              OSCP
            </span>
            <span className="text-xs md:text-sm font-bold font-mono text-slate-300 border border-slate-700/80 px-3 py-1 rounded bg-slate-900/60">
              CEH v12
            </span>
            <span className="text-xs md:text-sm font-bold font-mono text-slate-300 border border-slate-700/80 px-3 py-1 rounded bg-slate-900/60">
              CompTIA Security+
            </span>
            <span className="text-xs md:text-sm font-bold font-mono text-slate-300 border border-slate-700/80 px-3 py-1 rounded bg-slate-900/60">
              PNPT
            </span>
            <span className="text-xs md:text-sm font-bold font-mono text-slate-300 border border-slate-700/80 px-3 py-1 rounded bg-slate-900/60">
              CRTO
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-bounce text-slate-500">
        <ChevronDown className="w-5 h-5 text-cyan-400/80" />
      </div>
    </section>
  );
}
