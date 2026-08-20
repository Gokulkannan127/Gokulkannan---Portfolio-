"use client";

import React from "react";
import { EXPERIENCES } from "@/data/portfolioData";
import { Briefcase, Building2, CheckCircle2, Terminal } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-dark-900/40 relative border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 font-mono text-xs mb-3 border border-cyan-500/20">
            <Briefcase className="w-3.5 h-3.5" />
            <span>PRACTICAL ENGAGEMENTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
            Experience
          </h2>
          <p className="text-zinc-400 text-sm max-w-xl">
            Practical domain experience applying Python programming and structured data analytics workflows.
          </p>
        </div>

        {/* Vertical Timeline Layout */}
        <div className="relative max-w-3xl pl-6 sm:pl-8 border-l border-sky-500/30 space-y-10">
          {EXPERIENCES.map((exp, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-dark-950 border-2 border-sky-400 group-hover:scale-125 group-hover:border-emerald-400 transition-all flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-sky-400 group-hover:bg-emerald-400" />
              </div>

              {/* Card */}
              <div className="p-6 rounded-2xl bg-dark-950/90 border border-white/[0.08] group-hover:border-sky-500/30 transition-all backdrop-blur-sm space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-sky-300 transition-colors">
                    {exp.role}
                  </h3>
                  <span className="text-xs font-mono text-emerald-400 px-2.5 py-0.5 rounded bg-emerald-950/50 border border-emerald-500/20">
                    Verified Engagement
                  </span>
                </div>

                <div className="flex items-center gap-2 text-zinc-400 text-sm font-medium">
                  <Building2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>{exp.organization}</span>
                </div>

                <p className="text-zinc-300 text-sm leading-relaxed pt-1">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
