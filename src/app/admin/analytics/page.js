"use client";

import React from "react";
import StatsCard from "@/components/admin/StatsCard";
import { adminAnalyticsData } from "@/data/adminMockData";
import {
  BarChart3,
  TrendingUp,
  Users,
  Download,
  DollarSign,
  Eye,
  Globe,
  PieChart
} from "lucide-react";

export default function AnalyticsPage() {
  const maxViews = Math.max(...adminAnalyticsData.viewsOverTime.map((d) => d.views));

  return (
    <div className="space-y-6 font-mono">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-100 font-heading">
          Analytics & Traffic Insights
        </h1>
        <p className="text-xs text-slate-400">
          Monthly traffic trends, writeup reads, tool download velocity, and premium subscription conversions.
        </p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatsCard
          title="Monthly Pageviews"
          value="61,800"
          change="+14.2%"
          changeType="positive"
          icon={Eye}
          color="cyan"
        />
        <StatsCard
          title="Tool Downloads"
          value="19,400"
          change="+18.5%"
          changeType="positive"
          icon={Download}
          color="purple"
        />
        <StatsCard
          title="Conversion Rate"
          value="16.7%"
          change="+2.1%"
          changeType="positive"
          icon={TrendingUp}
          color="emerald"
        />
      </div>

      {/* Monthly Views Chart Bar Representation */}
      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-4 h-4 text-cyan-400" />
            <h2 className="text-sm font-bold text-slate-100">Monthly Pageviews & Growth (2026)</h2>
          </div>
          <span className="text-xs text-emerald-400 font-bold">+117% YoY Growth</span>
        </div>

        {/* Bar Chart Visualization */}
        <div className="h-64 flex items-end justify-between gap-2 pt-6">
          {adminAnalyticsData.viewsOverTime.map((item) => {
            const heightPercent = Math.round((item.views / maxViews) * 100);
            return (
              <div key={item.month} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                <div className="text-[10px] text-cyan-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  {(item.views / 1000).toFixed(1)}k
                </div>
                <div
                  className="w-full bg-gradient-to-t from-cyan-500/20 via-cyan-500/60 to-cyan-400 rounded-t-xl group-hover:bg-cyan-300 transition-all relative"
                  style={{ height: `${heightPercent}%` }}
                />
                <span className="text-[11px] text-slate-400 font-bold">{item.month}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Top Categories Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
          <h2 className="text-sm font-bold text-slate-100 border-b border-slate-800 pb-3">
            Traffic Distribution by Category
          </h2>

          <div className="space-y-3">
            {adminAnalyticsData.topCategories.map((cat) => (
              <div key={cat.name} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-300 font-bold">{cat.name}</span>
                  <span className="text-cyan-400 font-bold">{cat.percentage}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-900 overflow-hidden">
                  <div
                    className="h-full bg-cyan-400 rounded-full"
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tier Breakdown */}
        <div className="bg-[#111827] border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
          <h2 className="text-sm font-bold text-slate-100 border-b border-slate-800 pb-3">
            Active Subscription Tiers
          </h2>

          <div className="space-y-3">
            {adminAnalyticsData.conversionByTier.map((t) => (
              <div
                key={t.tier}
                className="p-3 rounded-xl bg-[#0A0E1A] border border-slate-800 flex items-center justify-between text-xs"
              >
                <span className="font-bold text-slate-200">{t.tier}</span>
                <span className="font-bold text-purple-400 font-mono">
                  {t.count.toLocaleString()} Users
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
