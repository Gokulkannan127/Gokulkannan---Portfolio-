"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { 
  User, 
  MapPin, 
  GraduationCap, 
  Code2, 
  Database, 
  Target,
  Award,
  Sparkles,
  CheckCircle2
} from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-dark-950 relative border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 text-sky-300 font-mono text-xs mb-3 border border-sky-500/20">
            <User className="w-3.5 h-3.5" />
            <span>BACKGROUND & INTENT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            About Me
          </h2>
        </div>

        {/* Main Grid: Narrative & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Bio Narrative */}
          <div className="lg:col-span-7 space-y-5 text-zinc-300 text-base sm:text-lg leading-relaxed">
            {PERSONAL_INFO.aboutText.map((paragraph, idx) => (
              <p key={idx} className="bg-dark-900/60 p-4 sm:p-5 rounded-2xl border border-white/[0.06] text-zinc-200">
                {paragraph}
              </p>
            ))}

            {/* Quick Metadata Pill Container */}
            <div className="pt-2 flex flex-wrap gap-3 text-xs font-mono text-zinc-400">
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-dark-900 border border-white/[0.06]">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-dark-900 border border-white/[0.06]">
                <Target className="w-3.5 h-3.5 text-emerald-400" />
                <span>Target: Python Dev / Data Analyst</span>
              </div>
            </div>
          </div>

          {/* Right: Key Stats & Photo Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Mini Photo & Identity Highlight */}
            <div className="p-4 rounded-2xl bg-dark-900/90 border border-white/[0.08] flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-sky-500/30 bg-dark-950 shrink-0 shadow-lg">
                <img
                  src="/gokulkannan.jpg"
                  alt="Gokulkannan S"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">Gokulkannan S</h4>
                <p className="text-xs text-sky-400 font-mono">B.Tech AI & Data Science</p>
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Entry-Level Candidate</span>
                </div>
              </div>
            </div>

            <div className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span>Key Highlights</span>
            </div>

            {/* 4 Stats Cards */}
            <div className="grid grid-cols-2 gap-3.5">
              {/* Stat 1 */}
              <div className="p-4 sm:p-5 rounded-2xl bg-dark-900/90 border border-white/[0.08] hover:border-sky-500/30 transition-all">
                <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1 font-mono text-sky-400">
                  3+
                </div>
                <div className="text-sm font-semibold text-zinc-200">
                  Projects
                </div>
                <div className="text-xs text-zinc-400 font-mono mt-0.5">
                  Python & Data Focus
                </div>
              </div>

              {/* Stat 2 */}
              <div className="p-4 sm:p-5 rounded-2xl bg-dark-900/90 border border-white/[0.08] hover:border-emerald-500/30 transition-all">
                <div className="text-xl sm:text-2xl font-extrabold text-white mb-1 font-mono text-emerald-400">
                  Python
                </div>
                <div className="text-sm font-semibold text-zinc-200">
                  Focused
                </div>
                <div className="text-xs text-zinc-400 font-mono mt-0.5">
                  Core Programming
                </div>
              </div>

              {/* Stat 3 */}
              <div className="p-4 sm:p-5 rounded-2xl bg-dark-900/90 border border-white/[0.08] hover:border-cyan-500/30 transition-all">
                <div className="text-xl sm:text-2xl font-extrabold text-white mb-1 font-mono text-cyan-300">
                  AI & DS
                </div>
                <div className="text-sm font-semibold text-zinc-200">
                  Specialization
                </div>
                <div className="text-xs text-zinc-400 font-mono mt-0.5">
                  B.Tech Final Year
                </div>
              </div>

              {/* Stat 4 */}
              <div className="p-4 sm:p-5 rounded-2xl bg-dark-900/90 border border-white/[0.08] hover:border-amber-500/30 transition-all">
                <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1 font-mono text-amber-400">
                  7.53
                </div>
                <div className="text-sm font-semibold text-zinc-200">
                  CGPA
                </div>
                <div className="text-xs text-zinc-400 font-mono mt-0.5">
                  Anna University
                </div>
              </div>
            </div>

            {/* Fresher Readiness Banner */}
            <div className="p-4 rounded-xl bg-gradient-to-r from-sky-950/40 via-dark-900 to-dark-850 border border-sky-500/20 text-xs font-mono text-zinc-300 space-y-1">
              <div className="text-sky-300 font-semibold flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" />
                <span>Entry-Level Candidate Positioning</span>
              </div>
              <p className="text-zinc-400 text-[11px] leading-relaxed">
                Prepared with practical project implementations in data analysis, secure password handling, and AI resume evaluation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
