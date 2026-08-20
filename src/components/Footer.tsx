"use client";

import React from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-dark-950 border-t border-white/[0.08] py-12 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Positioning */}
          <div className="flex flex-col items-center md:items-start space-y-1 text-center md:text-left">
            <div className="flex items-center gap-2">
              <span className="h-7 w-7 rounded bg-dark-900 border border-sky-500/30 flex items-center justify-center text-white font-mono font-bold text-xs">
                GK.
              </span>
              <span className="font-bold text-white font-mono text-sm tracking-wider">
                GOKULKANNAN S
              </span>
            </div>
            <p className="text-xs text-zinc-400 font-mono">
              {PERSONAL_INFO.primaryTitle}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2.5 rounded-lg bg-dark-900 hover:bg-dark-850 text-zinc-400 hover:text-white border border-white/[0.06] hover:border-sky-500/30 transition-all"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2.5 rounded-lg bg-dark-900 hover:bg-dark-850 text-zinc-400 hover:text-white border border-white/[0.06] hover:border-sky-500/30 transition-all"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email Gokulkannan"
              className="p-2.5 rounded-lg bg-dark-900 hover:bg-dark-850 text-zinc-400 hover:text-white border border-white/[0.06] hover:border-sky-500/30 transition-all"
              title="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-2.5 rounded-lg bg-dark-900 hover:bg-dark-850 text-zinc-400 hover:text-white border border-white/[0.06] hover:border-sky-500/30 transition-all ml-2"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Copyright Notice */}
        <div className="mt-8 pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-zinc-400 gap-3 text-center sm:text-left">
          <div>© 2026 Gokulkannan S. All rights reserved.</div>
          <div>Built with Next.js, TypeScript & Tailwind CSS</div>
        </div>
      </div>
    </footer>
  );
}
