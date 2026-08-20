"use client";

import React, { useState, useEffect } from "react";
import { PERSONAL_INFO, PROJECTS, EXPERIENCES, EDUCATION, CERTIFICATIONS, SKILL_CATEGORIES } from "@/data/portfolioData";
import { X, Printer, Download, Mail, Phone, MapPin, Github, Linkedin, ExternalLink, FileText, CheckCircle2, Eye } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [activeTab, setActiveTab] = useState<"doc" | "formatted">("doc");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const googleDocPreviewUrl = "https://docs.google.com/document/d/1-bVFcnkF0DGwINtC1DSKGzEQ6eb2zjQV/preview";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-5xl max-h-[94vh] overflow-y-auto bg-dark-900 border border-white/10 rounded-2xl shadow-2xl flex flex-col text-zinc-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5 border-b border-white/[0.08] bg-dark-900/95 backdrop-blur-md print:hidden">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
              <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                OFFICIAL RESUME
              </span>
            </div>

            {/* Tab switch */}
            <div className="flex items-center gap-1 bg-dark-950 p-1 rounded-lg border border-white/[0.06] text-xs font-mono">
              <button
                onClick={() => setActiveTab("doc")}
                className={`px-2.5 py-1 rounded transition-colors ${
                  activeTab === "doc"
                    ? "bg-sky-500/20 text-sky-300 font-semibold border border-sky-500/30"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                Google Doc
              </button>
              <button
                onClick={() => setActiveTab("formatted")}
                className={`px-2.5 py-1 rounded transition-colors ${
                  activeTab === "formatted"
                    ? "bg-sky-500/20 text-sky-300 font-semibold border border-sky-500/30"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                Print Format
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 text-xs font-mono border border-sky-500/30 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Open in Google Docs</span>
            </a>

            <a
              href={PERSONAL_INFO.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-850 hover:bg-dark-800 text-zinc-200 text-xs font-mono border border-white/10 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span>Download PDF</span>
            </a>

            {activeTab === "formatted" && (
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-850 hover:bg-dark-800 text-zinc-200 text-xs font-mono border border-white/10 transition-colors"
                title="Print or Save as PDF"
              >
                <Printer className="w-3.5 h-3.5 text-sky-400" />
                <span className="hidden sm:inline">Print</span>
              </button>
            )}

            <button
              onClick={onClose}
              className="p-1.5 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Close resume modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        {activeTab === "doc" ? (
          <div className="w-full h-[75vh] bg-zinc-100">
            <iframe
              src={googleDocPreviewUrl}
              className="w-full h-full border-0"
              title="Gokulkannan S Official Resume Document"
            />
          </div>
        ) : (
          /* Printable Resume Document Container */
          <div className="p-6 sm:p-10 bg-white text-zinc-900 font-sans text-xs sm:text-sm leading-relaxed overflow-y-auto print:p-0 print:bg-white print:text-black">
            {/* Header with Photo */}
            <div className="border-b-2 border-zinc-800 pb-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="space-y-1">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 uppercase">
                  {PERSONAL_INFO.name}
                </h1>
                <p className="text-sm font-semibold text-zinc-700">
                  {PERSONAL_INFO.primaryTitle}
                </p>
                <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-zinc-600 font-mono pt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    {PERSONAL_INFO.location}
                  </span>
                  <span>•</span>
                  <a href={`mailto:${PERSONAL_INFO.email}`} className="text-blue-700 hover:underline">
                    {PERSONAL_INFO.email}
                  </a>
                  <span>•</span>
                  <span>{PERSONAL_INFO.phoneDisplay}</span>
                  <span>•</span>
                  <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
                    github.com/Gokulkannan127
                  </a>
                  <span>•</span>
                  <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:underline">
                    linkedin.com/in/gokulkannan-s-82903a306
                  </a>
                </div>
              </div>

              {/* Passport Photo */}
              <div className="w-20 h-24 sm:w-24 sm:h-28 rounded-lg overflow-hidden border-2 border-zinc-300 shadow-sm shrink-0 bg-zinc-100">
                <img
                  src="/gokulkannan.jpg"
                  alt="Gokulkannan S"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Professional Summary */}
            <div className="mb-6">
              <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-zinc-800 border-b border-zinc-300 pb-1 mb-2">
                Summary
              </h2>
              <p className="text-zinc-800 text-xs sm:text-sm leading-normal">
                Final-year B.Tech Artificial Intelligence and Data Science student with a strong foundation in Python development, data analysis, and frontend development. Experienced in exploratory data analysis (EDA), data structures, and practical application development. Targeting entry-level Python Developer and Data Analyst roles.
              </p>
            </div>

            {/* Technical Skills */}
            <div className="mb-6">
              <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-zinc-800 border-b border-zinc-300 pb-1 mb-2">
                Technical Skills
              </h2>
              <div className="space-y-1.5 text-xs">
                <div>
                  <span className="font-bold text-zinc-900">Programming:</span>{" "}
                  <span className="text-zinc-700">Python</span>
                </div>
                <div>
                  <span className="font-bold text-zinc-900">Data Analysis & Visualization:</span>{" "}
                  <span className="text-zinc-700">Pandas, NumPy, Matplotlib, Data Analysis, Data Visualization</span>
                </div>
                <div>
                  <span className="font-bold text-zinc-900">Frontend:</span>{" "}
                  <span className="text-zinc-700">HTML, CSS</span>
                </div>
                <div>
                  <span className="font-bold text-zinc-900">Core Concepts:</span>{" "}
                  <span className="text-zinc-700">Data Structures, JSON File Handling, Problem Solving</span>
                </div>
                <div>
                  <span className="font-bold text-zinc-900">Tools & IDEs:</span>{" "}
                  <span className="text-zinc-700">Microsoft Excel, VS Code, PyCharm</span>
                </div>
              </div>
            </div>

            {/* Projects */}
            <div className="mb-6">
              <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-zinc-800 border-b border-zinc-300 pb-1 mb-3">
                Key Projects
              </h2>
              <div className="space-y-4">
                {PROJECTS.map((proj) => (
                  <div key={proj.id} className="space-y-1">
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-zinc-950 text-xs sm:text-sm">
                        {proj.title} <span className="font-normal text-zinc-600">| {proj.tech.join(", ")}</span>
                      </span>
                      <span className="text-[11px] font-mono text-zinc-500">{proj.category}</span>
                    </div>
                    <p className="text-zinc-700 text-xs italic">{proj.description}</p>
                    <ul className="list-disc list-outside pl-4 space-y-0.5 text-xs text-zinc-800">
                      {proj.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div className="mb-6">
              <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-zinc-800 border-b border-zinc-300 pb-1 mb-3">
                Practical Experience
              </h2>
              <div className="space-y-3">
                {EXPERIENCES.map((exp, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-zinc-950 text-xs sm:text-sm">{exp.role}</span>
                      <span className="text-xs font-semibold text-zinc-700">{exp.organization}</span>
                    </div>
                    <p className="text-zinc-800 text-xs mt-0.5">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="mb-6">
              <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-zinc-800 border-b border-zinc-300 pb-1 mb-3">
                Education
              </h2>
              <div className="space-y-2.5">
                {EDUCATION.map((edu, i) => (
                  <div key={i} className="flex justify-between items-baseline text-xs">
                    <div>
                      <span className="font-bold text-zinc-900">{edu.degree}</span>
                      <div className="text-zinc-600">{edu.institution}</div>
                    </div>
                    <span className="font-mono font-bold text-zinc-900">{edu.score}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-zinc-800 border-b border-zinc-300 pb-1 mb-2">
                Certifications & Training
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-zinc-800">
                {CERTIFICATIONS.map((c, i) => (
                  <div key={i} className="flex items-start gap-1.5">
                    <span className="text-zinc-400">•</span>
                    <span>
                      <span className="font-semibold text-zinc-900">{c.title}</span> — {c.issuer}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Modal Bottom Bar */}
        <div className="p-4 border-t border-white/[0.08] bg-dark-900 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono text-sky-400 hover:text-sky-300 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open in Google Docs (Full Document)</span>
          </a>

          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 text-xs font-mono border border-emerald-500/30 transition-colors flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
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
