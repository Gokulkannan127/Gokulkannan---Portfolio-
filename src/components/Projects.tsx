"use client";

import React from "react";
import { PROJECTS } from "@/data/portfolioData";
import { Project } from "@/types";
import { 
  FolderGit2, 
  ArrowUpRight, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  Layers, 
  Eye,
  BarChart,
  Sparkles
} from "lucide-react";
import { RestaurantEDAVisual, PasswordManagerVisual, ResumeAnalyzerVisual } from "./DataVisuals";

interface ProjectsProps {
  onSelectProject: (project: Project) => void;
}

export default function Projects({ onSelectProject }: ProjectsProps) {
  return (
    <section id="projects" className="py-24 bg-dark-950 relative border-t border-white/[0.04]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-sky-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-emerald-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 text-sky-300 font-mono text-xs mb-3 border border-sky-500/20">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-3">
            Featured Projects
          </h2>
          <p className="text-zinc-400 text-base max-w-2xl leading-relaxed">
            Practical projects built with Python, data analysis, and application development.
          </p>
        </div>

        {/* 3 Premium Project Cards */}
        <div className="space-y-12">
          {PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group cursor-pointer rounded-3xl bg-dark-900/80 border border-white/[0.08] hover:border-sky-500/40 p-6 sm:p-8 lg:p-10 transition-all duration-300 hover:shadow-2xl hover:shadow-sky-500/5 hover:-translate-y-1 backdrop-blur-md"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Left details (Col 1-7) */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Category & Project Index */}
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono font-bold text-sky-400 px-2.5 py-1 rounded bg-sky-500/10 border border-sky-500/20">
                      PROJECT {project.number}
                    </span>
                    <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                      {project.category}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-sky-300 transition-colors flex items-center gap-2">
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-sky-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </h3>

                  {/* Description */}
                  <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights with bullets */}
                  <div className="space-y-2 pt-1">
                    <div className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                      Key Highlights:
                    </div>
                    <ul className="space-y-2">
                      {project.highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack Badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-lg bg-dark-950 border border-white/[0.06] text-zinc-300 group-hover:border-sky-500/20 text-xs font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-3" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={() => onSelectProject(project)}
                      className="px-4 py-2 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-semibold transition-all flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Deep Dive Details</span>
                    </button>

                    <div className="group/btn relative">
                      <button
                        disabled
                        className="px-3.5 py-2 rounded-xl bg-dark-950 border border-white/[0.06] text-zinc-400 text-xs font-mono flex items-center gap-1.5 cursor-not-allowed opacity-70"
                        title="[PROJECT LINK NEEDED]"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>View Project</span>
                      </button>
                    </div>

                    <div className="group/btn relative">
                      <button
                        disabled
                        className="px-3.5 py-2 rounded-xl bg-dark-950 border border-white/[0.06] text-zinc-400 text-xs font-mono flex items-center gap-1.5 cursor-not-allowed opacity-70"
                        title="[GITHUB LINK NEEDED]"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Visual Component (Col 8-12) */}
                <div className="lg:col-span-5">
                  <div className="transition-transform duration-300 group-hover:scale-[1.02]">
                    {project.visualType === "restaurant-eda" && <RestaurantEDAVisual />}
                    {project.visualType === "password-manager" && <PasswordManagerVisual />}
                    {project.visualType === "resume-analyzer" && <ResumeAnalyzerVisual />}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
