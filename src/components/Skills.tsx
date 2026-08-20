"use client";

import React, { useState } from "react";
import { SKILL_CATEGORIES } from "@/data/portfolioData";
import { 
  Code2, 
  BarChart3, 
  Layout, 
  Binary, 
  Wrench, 
  CheckCircle2, 
  Layers,
  Sparkles,
  FileSpreadsheet,
  Terminal,
  Cpu
} from "lucide-react";

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const getCategoryIcon = (title: string) => {
    switch (title) {
      case "Programming":
        return <Code2 className="w-5 h-5 text-sky-400" />;
      case "Data Analysis":
        return <BarChart3 className="w-5 h-5 text-emerald-400" />;
      case "Frontend":
        return <Layout className="w-5 h-5 text-cyan-400" />;
      case "Core Concepts":
        return <Binary className="w-5 h-5 text-amber-400" />;
      case "Tools & IDEs":
        return <Wrench className="w-5 h-5 text-purple-400" />;
      default:
        return <Layers className="w-5 h-5 text-sky-400" />;
    }
  };

  const getSkillIcon = (skill: string) => {
    switch (skill) {
      case "Python":
        return <Code2 className="w-4 h-4 text-sky-400" />;
      case "Pandas":
      case "NumPy":
      case "Matplotlib":
      case "Data Analysis":
      case "Data Visualization":
        return <BarChart3 className="w-4 h-4 text-emerald-400" />;
      case "HTML":
      case "CSS":
        return <Layout className="w-4 h-4 text-cyan-400" />;
      case "Data Structures":
      case "JSON File Handling":
      case "Problem Solving":
        return <Binary className="w-4 h-4 text-amber-400" />;
      case "Microsoft Excel":
        return <FileSpreadsheet className="w-4 h-4 text-emerald-400" />;
      case "VS Code":
      case "PyCharm":
        return <Terminal className="w-4 h-4 text-purple-400" />;
      default:
        return <CheckCircle2 className="w-4 h-4 text-zinc-400" />;
    }
  };

  const filteredCategories =
    selectedCategory === "All"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.title === selectedCategory);

  return (
    <section id="skills" className="py-20 bg-dark-900/60 relative border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-mono text-xs mb-3 border border-emerald-500/20">
            <Cpu className="w-3.5 h-3.5" />
            <span>TECHNICAL PROFICIENCIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
            Skills & Expertise
          </h2>
          <p className="text-zinc-400 text-sm max-w-xl">
            Categorized technical stack based exclusively on verified course work and hands-on implementations.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSelectedCategory("All")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
              selectedCategory === "All"
                ? "bg-sky-500 text-dark-950 font-bold shadow-sm"
                : "bg-dark-850 text-zinc-400 hover:text-white border border-white/[0.06]"
            }`}
          >
            All Categories ({SKILL_CATEGORIES.reduce((acc, c) => acc + c.skills.length, 0)})
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.title}
              onClick={() => setSelectedCategory(category.title)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all ${
                selectedCategory === category.title
                  ? "bg-sky-500 text-dark-950 font-bold shadow-sm"
                  : "bg-dark-850 text-zinc-400 hover:text-white border border-white/[0.06]"
              }`}
            >
              {category.title} ({category.skills.length})
            </button>
          ))}
        </div>

        {/* Categorized Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <div
              key={category.title}
              className="p-6 rounded-2xl bg-dark-950/90 border border-white/[0.08] hover:border-sky-500/30 transition-all group flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-dark-900 border border-white/[0.06] group-hover:border-sky-500/30 transition-colors">
                      {getCategoryIcon(category.title)}
                    </div>
                    <h3 className="text-base font-bold text-white tracking-wide">
                      {category.title}
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono text-zinc-500 bg-dark-900 px-2 py-0.5 rounded border border-white/[0.04]">
                    {category.skills.length} {category.skills.length === 1 ? "skill" : "skills"}
                  </span>
                </div>

                {/* Category Description */}
                <p className="text-xs text-zinc-400 mb-5 leading-relaxed">
                  {category.description}
                </p>
              </div>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.04]">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-900 hover:bg-dark-850 border border-white/[0.06] hover:border-sky-500/30 text-zinc-200 text-xs font-mono transition-all"
                  >
                    {getSkillIcon(skill)}
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Note regarding strict verification */}
        <div className="mt-8 p-3.5 rounded-xl bg-dark-950/50 border border-white/[0.04] flex items-center justify-between text-xs font-mono text-zinc-500">
          <span>* Skill list strictly contains verified competencies with no inflated tooling.</span>
          <span className="text-emerald-400/80">Recruiter Verified</span>
        </div>
      </div>
    </section>
  );
}
