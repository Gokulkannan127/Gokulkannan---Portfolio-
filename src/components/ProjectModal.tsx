"use client";

import React, { useEffect } from "react";
import { Project } from "@/types";
import { 
  X, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Lightbulb, 
  HelpCircle, 
  Terminal 
} from "lucide-react";
import { RestaurantEDAVisual, PasswordManagerVisual, ResumeAnalyzerVisual } from "./DataVisuals";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-dark-900 border border-white/10 rounded-2xl shadow-2xl text-zinc-100 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-white/[0.08] bg-dark-900/95 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-sky-400 font-semibold px-2.5 py-1 rounded bg-sky-500/10 border border-sky-500/20">
              PROJECT {project.number}
            </span>
            <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
              {project.category}
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close project modal"
            className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 space-y-8">
          {/* Title & Tagline */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
              {project.title}
            </h2>
            <p className="text-zinc-300 text-base leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Interactive Project Visual Mockup */}
          <div className="rounded-xl overflow-hidden border border-white/10 bg-dark-950/50 p-2 sm:p-4">
            <div className="text-xs font-mono text-zinc-400 mb-2 flex items-center gap-1.5 px-2">
              <Terminal className="w-3.5 h-3.5 text-sky-400" />
              <span>Interactive Component Simulation</span>
            </div>
            {project.visualType === "restaurant-eda" && <RestaurantEDAVisual />}
            {project.visualType === "password-manager" && <PasswordManagerVisual />}
            {project.visualType === "resume-analyzer" && <ResumeAnalyzerVisual />}
          </div>

          {/* Problem & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-dark-950/70 border border-white/[0.06] space-y-2.5">
              <div className="flex items-center gap-2 text-amber-400 font-semibold text-sm">
                <HelpCircle className="w-4 h-4" />
                <span>The Problem</span>
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed">
                {project.problem}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-dark-950/70 border border-white/[0.06] space-y-2.5">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                <Sparkles className="w-4 h-4" />
                <span>The Solution</span>
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Technologies Used */}
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-sky-400" />
              Technologies & Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-lg bg-dark-950 border border-sky-500/20 text-sky-300 font-mono text-xs"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Key Features & Highlights */}
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Key Features & Highlights
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.highlights.map((highlight, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 p-3 rounded-lg bg-dark-950/50 border border-white/[0.04] text-xs sm:text-sm text-zinc-300 leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* What I Learned */}
          <div>
            <h3 className="text-sm font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-2 mb-3">
              <Lightbulb className="w-4 h-4 text-amber-400" />
              Key Learnings & Takeaways
            </h3>
            <ul className="space-y-2">
              {project.whatILearned.map((learning, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-sm text-zinc-300 leading-relaxed"
                >
                  <span className="text-sky-400 font-mono font-bold mr-1">0{idx + 1}.</span>
                  <span>{learning}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer / Actions */}
        <div className="sticky bottom-0 p-6 border-t border-white/[0.08] bg-dark-900/95 backdrop-blur-md flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs font-mono text-zinc-400">
            Status: <span className="text-emerald-400">Verified Project</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="group relative">
              <button
                disabled
                className="px-4 py-2 rounded-lg bg-dark-950 border border-white/10 text-zinc-400 text-xs font-mono flex items-center gap-2 cursor-not-allowed opacity-80"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>View Project [LINK NEEDED]</span>
              </button>
            </div>

            <div className="group relative">
              <button
                disabled
                className="px-4 py-2 rounded-lg bg-dark-950 border border-white/10 text-zinc-400 text-xs font-mono flex items-center gap-2 cursor-not-allowed opacity-80"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub [LINK NEEDED]</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-medium text-xs transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
