import React from "react";
import { Star, Quote } from "lucide-react";
import { MOCK_TESTIMONIALS } from "@/data/mockData";

export default function Testimonials() {
  return (
    <section className="py-20 bg-[#0A0E1A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
            TESTIMONIALS
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 font-heading mt-2">
            Trusted by Pentesters & Security Engineers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {MOCK_TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="rounded-2xl p-6 bg-[#111827]/80 backdrop-blur-md border border-slate-800/80 hover:border-cyan-500/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center space-x-1 text-amber-400 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs md:text-sm text-slate-300 italic leading-relaxed mb-6">
                  &quot;{t.text}&quot;
                </p>
              </div>

              <div className="flex items-center space-x-3 border-t border-slate-800/80 pt-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-cyan-500/30"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-100">{t.name}</h4>
                  <p className="text-[11px] text-slate-400 font-mono">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
