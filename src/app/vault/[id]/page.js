"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import GlobalPremiumBanner from "@/components/layout/GlobalPremiumBanner";
import ResourceViewer from "@/components/vault/ResourceViewer";
import VaultCard from "@/components/vault/VaultCard";
import SearchModal from "@/components/ui/SearchModal";
import { MOCK_RESOURCES, MOCK_USER } from "@/data/mockData";
import { ChevronRight, ArrowLeft, FolderTree, Shield } from "lucide-react";

export default function ResourceDetailPage({ params }) {
  const unwrappedParams = use(params);
  const resourceId = unwrappedParams.id;
  const [searchOpen, setSearchOpen] = useState(false);

  const resource = MOCK_RESOURCES.find(
    (r) => r.id === resourceId || r.slug === resourceId
  );

  if (!resource) {
    return (
      <div className="min-h-screen bg-[#0A0E1A] text-slate-100 flex flex-col justify-between font-sans">
        <Navbar onOpenSearch={() => setSearchOpen(true)} />
        <div className="max-w-xl mx-auto px-4 py-32 text-center space-y-4">
          <h1 className="text-2xl font-bold font-heading text-slate-100">
            Resource Not Found
          </h1>
          <p className="text-xs text-slate-400 font-mono">
            The requested OffSec note or script does not exist in the CyberForge Vault.
          </p>
          <Link
            href="/vault"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-bold font-mono hover:bg-cyan-500/20"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Vault Explorer</span>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  // Related Resources in same category or difficulty
  const relatedResources = MOCK_RESOURCES.filter(
    (r) => r.id !== resource.id && (r.category === resource.category || r.difficulty === resource.difficulty)
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-slate-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <GlobalPremiumBanner />
      <Navbar onOpenSearch={() => setSearchOpen(true)} />
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Main Detail Container */}
      <main className="flex-1 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 w-full space-y-8">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center space-x-2 text-xs font-mono text-slate-400 overflow-x-auto py-1">
          <Link href="/vault" className="hover:text-cyan-400 flex items-center space-x-1">
            <FolderTree className="w-3.5 h-3.5 text-cyan-400" />
            <span>vault://</span>
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-600" />
          <Link href={`/vault?category=${resource.categorySlug}`} className="hover:text-cyan-400 truncate">
            {resource.category}
          </Link>
          <ChevronRight className="w-3 h-3 text-slate-600" />
          <span className="text-cyan-400 truncate">{resource.title}</span>
        </div>

        {/* Resource Main Viewer Component */}
        <ResourceViewer resource={resource} isUserPremium={MOCK_USER.isPremium} />

        {/* Related Resources */}
        {relatedResources.length > 0 && (
          <div className="pt-12 border-t border-slate-800/80 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-100 font-heading">
                Related OffSec Research & Scripts
              </h3>
              <Link
                href="/vault"
                className="text-xs font-mono text-cyan-400 hover:underline"
              >
                View Vault Explorer →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedResources.map((rel) => (
                <VaultCard key={rel.id} resource={rel} />
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
