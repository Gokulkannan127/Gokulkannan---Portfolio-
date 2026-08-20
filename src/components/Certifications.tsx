"use client";

import React, { useState } from "react";
import { CERTIFICATIONS } from "@/data/portfolioData";
import { Award, ExternalLink, CheckCircle2, ShieldCheck, Cpu, Code2, BarChart2 } from "lucide-react";

export default function Certifications() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Python", "Data Analysis", "AI & Emerging Tech", "Cybersecurity & IoT"];

  const getIssuerBadgeColor = (issuer: string) => {
    switch (issuer) {
      case "Infosys":
        return "text-sky-300 bg-sky-950/60 border-sky-500/30";
      case "Cognifyz Technologies":
        return "text-emerald-300 bg-emerald-950/60 border-emerald-500/30";
      case "Tata Forage":
        return "text-amber-300 bg-amber-950/60 border-amber-500/30";
      case "Cisco Networking Academy":
        return "text-cyan-300 bg-cyan-950/60 border-cyan-500/30";
      default:
        return "text-purple-300 bg-purple-950/60 border-purple-500/30";
    }
  };

  const filteredCerts =
    activeCategory === "All"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === activeCategory);

  return (
    <section id="certifications" className="py-20 bg-dark-900/50 relative border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 font-mono text-xs mb-3 border border-amber-500/20">
            <Award className="w-3.5 h-3.5" />
            <span>CONTINUOUS LEARNING & CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
            Certifications & Learning
          </h2>
          <p className="text-zinc-400 text-sm max-w-xl">
            Industry and academic certifications spanning Python programming, data analytics, cybersecurity, and emerging technologies.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeCategory === cat
                  ? "bg-amber-400 text-dark-950 font-bold shadow-sm"
                  : "bg-dark-850 text-zinc-400 hover:text-white border border-white/[0.06]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCerts.map((cert, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-dark-950/85 border border-white/[0.08] hover:border-amber-500/30 transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-mono font-medium px-2.5 py-0.5 rounded border ${getIssuerBadgeColor(cert.issuer)}`}>
                    {cert.issuer}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500 bg-dark-900 px-2 py-0.5 rounded">
                    {cert.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors leading-snug">
                  {cert.title}
                </h3>
              </div>

              {/* Action / Link Status */}
              <div className="mt-5 pt-3 border-t border-white/[0.04] flex items-center justify-between">
                <span className="text-[11px] font-mono text-zinc-400">
                  {cert.urlPlaceholder}
                </span>
                <div className="text-zinc-600 group-hover:text-amber-400 transition-colors">
                  <Award className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
