"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Terminal,
  Search,
  Menu,
  X,
  Lock,
  Bookmark,
  ChevronRight,
  Shield,
  FolderTree,
  Sparkles,
  LogOut,
  UserCheck
} from "lucide-react";
import { MOCK_USER } from "@/data/mockData";

export default function Navbar({ onOpenSearch }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setMobileMenuOpen(false);
      setUserDropdownOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  const navLinks = [
    { name: "Vault Explorer", href: "/vault" },
    { name: "Categories", href: "/categories" },
    { name: "Tools & Scripts", href: "/tools" },
    { name: "Pricing", href: "/pricing" },
    { name: "Premium", href: "/premium" },
  ];

  const isActive = (path) => {
    if (path === "/vault" && pathname.startsWith("/vault")) return true;
    if (path === "/categories" && pathname.startsWith("/categories")) return true;
    return pathname === path;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0E1A]/90 backdrop-blur-md border-b border-slate-800/80 shadow-2xl py-3"
          : "bg-[#0A0E1A]/70 backdrop-blur-sm border-b border-slate-800/40 py-4"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left: Brand Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border border-cyan-500/40 shadow-[0_0_15px_rgba(0,240,255,0.2)] group-hover:shadow-[0_0_25px_rgba(0,240,255,0.4)] group-hover:border-cyan-400 transition-all duration-300">
              <Terminal className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
              </span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-bold tracking-tight text-slate-100 font-heading">
                  CYBER<span className="text-cyan-400 font-extrabold">FORGE</span>
                </span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  VAULT
                </span>
              </div>
              <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase -mt-0.5">
                OffSec Knowledge Bank
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    active
                      ? "text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 shadow-[0_0_12px_rgba(0,240,255,0.1)]"
                      : "text-slate-300 hover:text-cyan-300 hover:bg-slate-800/50"
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-cyan-400 rounded-full shadow-[0_0_8px_#00f0ff]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Items */}
          <div className="flex items-center space-x-3">
            {/* Global Search Button */}
            <button
              onClick={onOpenSearch}
              className="flex items-center space-x-2 text-xs text-slate-400 hover:text-cyan-300 bg-slate-900/80 hover:bg-slate-800 px-3 py-2 rounded-xl border border-slate-800 hover:border-slate-700 transition-all group"
            >
              <Search className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
              <span className="hidden sm:inline">Search notes, tools, scripts...</span>
              <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono text-slate-500 bg-slate-800 rounded border border-slate-700">
                ⌘K
              </kbd>
            </button>

            {/* Premium Upgrade CTA Button */}
            <Link
              href="/pricing"
              className="hidden sm:flex items-center space-x-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl text-slate-950 bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-300 hover:from-cyan-300 hover:to-purple-300 shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all transform hover:scale-[1.02]"
            >
              <Lock className="w-3.5 h-3.5 text-slate-950 fill-current" />
              <span>Get Vault Pass</span>
            </Link>

            {/* User Profile Menu */}
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center space-x-2 p-1 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all"
              >
                <img
                  src={MOCK_USER.avatar}
                  alt={MOCK_USER.name}
                  className="w-8 h-8 rounded-lg object-cover border border-cyan-500/30"
                />
                <span className="hidden md:inline-block text-xs font-semibold text-slate-200 pr-1">
                  Alex
                </span>
              </button>

              {/* User Dropdown */}
              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-[#111827] border border-slate-800 shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-3 py-2 border-b border-slate-800/80 mb-1">
                    <p className="text-xs font-semibold text-slate-200">{MOCK_USER.name}</p>
                    <p className="text-[10px] text-slate-400 font-mono">{MOCK_USER.title}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-300 border border-slate-700">
                      Free Tier User
                    </span>
                  </div>

                  <Link
                    href="/vault"
                    className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs text-slate-300 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"
                  >
                    <FolderTree className="w-4 h-4 text-cyan-400" />
                    <span>Browse OffSec Vault</span>
                  </Link>

                  <Link
                    href="/dashboard"
                    className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs text-slate-300 hover:bg-cyan-500/10 hover:text-cyan-400 transition-colors"
                  >
                    <Bookmark className="w-4 h-4 text-purple-400" />
                    <span>My Saved Research ({MOCK_USER.savedResourcesCount})</span>
                  </Link>

                  <Link
                    href="/admin"
                    className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs text-cyan-300 bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 transition-colors"
                  >
                    <Shield className="w-4 h-4 text-cyan-400" />
                    <span className="font-bold">Admin CMS Dashboard</span>
                  </Link>

                  <Link
                    href="/pricing"
                    className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 hover:bg-cyan-500/20 transition-colors mt-1"
                  >
                    <span className="flex items-center space-x-1.5 font-bold">
                      <Lock className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Unlock Premium Vault</span>
                    </span>
                    <ChevronRight className="w-3.5 h-3.5 text-cyan-400" />
                  </Link>

                  <div className="border-t border-slate-800/80 mt-1 pt-1">
                    <Link
                      href="/auth/login"
                      className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Drawer Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-cyan-400"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0E1A]/95 border-b border-slate-800 p-4 space-y-3 animate-in fade-in slide-in-from-top duration-200">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "text-cyan-400 bg-cyan-500/10 border border-cyan-500/30"
                    : "text-slate-300 hover:bg-slate-800/60"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-800 space-y-2">
            <Link
              href="/pricing"
              className="block w-full text-center py-2.5 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-purple-400"
            >
              Get Premium Vault Pass 🔑
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
