"use client";

import React from "react";
import { EDUCATION } from "@/data/portfolioData";
import { GraduationCap, School, BookOpen, Award, CheckCircle2 } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-20 bg-dark-950 relative border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-300 font-mono text-xs mb-3 border border-purple-500/20">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC BACKGROUND</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
            Education
          </h2>
          <p className="text-zinc-400 text-sm max-w-xl">
            Formal undergraduate technical education in Artificial Intelligence and Data Science alongside secondary schooling credentials.
          </p>
        </div>

        {/* Education Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {EDUCATION.map((edu, idx) => (
            <div
              key={idx}
              className={`p-6 sm:p-7 rounded-2xl flex flex-col justify-between transition-all duration-300 ${
                edu.isMain
                  ? "bg-dark-900/90 border-2 border-sky-500/40 shadow-xl shadow-sky-500/5 lg:col-span-1 lg:row-span-1"
                  : "bg-dark-900/50 border border-white/[0.08] hover:border-white/20"
              }`}
            >
              <div className="space-y-4">
                {/* Header Badge */}
                <div className="flex items-center justify-between">
                  <div className={`p-2.5 rounded-xl ${edu.isMain ? "bg-sky-500/20 text-sky-300" : "bg-dark-850 text-zinc-400"}`}>
                    {edu.isMain ? <GraduationCap className="w-5 h-5" /> : <School className="w-5 h-5" />}
                  </div>
                  <span
                    className={`text-xs font-mono font-bold px-2.5 py-1 rounded ${
                      edu.isMain
                        ? "bg-sky-500/20 text-sky-300 border border-sky-500/30"
                        : "bg-dark-850 text-zinc-300 border border-white/[0.06]"
                    }`}
                  >
                    {edu.score}
                  </span>
                </div>

                {/* Degree / Certificate Title */}
                <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {edu.degree}
                </h3>

                {/* Institution */}
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {edu.institution}
                </p>
              </div>

              {/* Footer status */}
              <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-zinc-500">
                <span>{edu.scoreType === "CGPA" ? "Score Scale: 10.0" : "Board Standard"}</span>
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
