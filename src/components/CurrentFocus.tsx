"use client";

import React from "react";
import { CURRENT_FOCUS } from "@/data/portfolioData";
import { Compass, CheckCircle2, ArrowRight, Zap, Target } from "lucide-react";

export default function CurrentFocus() {
  return (
    <section className="py-16 bg-dark-950 relative border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-dark-900 via-dark-900/90 to-dark-950 border border-white/[0.08] p-8 sm:p-10 relative overflow-hidden">
          {/* Subtle accent glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/5 blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left header & intent */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 text-sky-300 font-mono text-xs border border-sky-500/20">
                <Target className="w-3.5 h-3.5" />
                <span>GROWTH OBJECTIVES</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                What I&apos;m Focused On
              </h2>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Actively strengthening core technical skills through real-world problem solving and continuous preparation for entry-level engineering and analytics roles.
              </p>
            </div>

            {/* Right: 5 Focus Items */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CURRENT_FOCUS.map((item, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-xl bg-dark-950/80 border border-white/[0.06] hover:border-sky-500/30 transition-all flex items-start gap-3 ${
                      index === CURRENT_FOCUS.length - 1 ? "sm:col-span-2 border-sky-500/30 bg-sky-950/15" : ""
                    }`}
                  >
                    <div className="p-1 rounded bg-sky-500/10 text-sky-400 mt-0.5 shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-zinc-200 leading-snug">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
