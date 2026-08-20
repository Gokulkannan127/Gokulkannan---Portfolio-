"use client";

import React, { useState } from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { 
  ArrowRight, 
  FileText, 
  Github, 
  Linkedin, 
  Mail, 
  CheckCircle2, 
  ChevronDown,
  User,
  Code2
} from "lucide-react";

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  const [activeTab, setActiveTab] = useState<"photo" | "code">("photo");

  const scrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector("#projects");
    if (element) {
      const navHeight = 72;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navHeight,
        behavior: "smooth",
      });
    }
  };

  const scrollToAbout = () => {
    const element = document.querySelector("#about");
    if (element) {
      const navHeight = 72;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - navHeight,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[94vh] flex items-center justify-center pt-24 pb-16 overflow-hidden bg-tech-grid"
    >
      {/* Subtle Ambient Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[380px] bg-sky-500/10 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[250px] bg-emerald-500/5 blur-[110px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Heading & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-dark-900 border border-sky-500/30 text-sky-300 font-mono text-xs shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="tracking-wide uppercase font-semibold">{PERSONAL_INFO.eyebrow}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
              Turning <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400">Python</span>, Data & Ideas Into Practical Solutions.
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-zinc-300 max-w-2xl leading-relaxed">
              {PERSONAL_INFO.heroSubheading}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-dark-950 font-bold text-sm transition-all shadow-lg shadow-sky-500/20 hover:shadow-sky-500/30 hover:translate-y-[-1px]"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-dark-900 hover:bg-dark-850 text-zinc-200 border border-white/10 hover:border-sky-500/30 font-medium text-sm transition-all hover:translate-y-[-1px]"
              >
                <FileText className="w-4 h-4 text-sky-400" />
                <span>View Full Resume</span>
              </button>
            </div>

            {/* Social Icons & Direct Contact quick pills */}
            <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
              <span className="text-xs font-mono text-zinc-400">Connect:</span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-lg bg-dark-900 hover:bg-dark-850 text-zinc-400 hover:text-white border border-white/[0.08] hover:border-sky-500/30 transition-all"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-lg bg-dark-900 hover:bg-dark-850 text-zinc-400 hover:text-white border border-white/[0.08] hover:border-sky-500/30 transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Send Email"
                className="p-2.5 rounded-lg bg-dark-900 hover:bg-dark-850 text-zinc-400 hover:text-white border border-white/[0.08] hover:border-sky-500/30 transition-all"
                title="Email Gokulkannan"
              >
                <Mail className="w-4 h-4" />
              </a>
              <div className="hidden sm:flex items-center gap-1.5 ml-2 text-xs font-mono text-zinc-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Open for Python & Data Roles</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Photo & Technical Profile Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-dark-900/90 border border-white/10 shadow-2xl overflow-hidden backdrop-blur-md">
              {/* Card Window Top Bar */}
              <div className="flex items-center justify-between px-4 py-3 bg-dark-950/90 border-b border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-[11px] font-mono text-zinc-400 ml-2">
                    {activeTab === "photo" ? "gokulkannan_portrait.jpg" : "gokulkannan_dev.py"}
                  </span>
                </div>

                {/* View Switcher Tabs */}
                <div className="flex items-center gap-1 bg-dark-900 p-1 rounded-lg border border-white/[0.06]">
                  <button
                    onClick={() => setActiveTab("photo")}
                    className={`flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-mono transition-all ${
                      activeTab === "photo"
                        ? "bg-sky-500/20 text-sky-300 font-semibold border border-sky-500/30"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <User className="w-3 h-3" />
                    <span>Portrait</span>
                  </button>
                  <button
                    onClick={() => setActiveTab("code")}
                    className={`flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-mono transition-all ${
                      activeTab === "code"
                        ? "bg-sky-500/20 text-sky-300 font-semibold border border-sky-500/30"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    <Code2 className="w-3 h-3" />
                    <span>Code</span>
                  </button>
                </div>
              </div>

              {/* Card Body */}
              {activeTab === "photo" ? (
                <div className="relative p-6 flex flex-col items-center text-center">
                  {/* Photo container with glowing border */}
                  <div className="relative group">
                    <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 opacity-30 blur group-hover:opacity-60 transition duration-500" />
                    <div className="relative w-48 h-56 sm:w-56 sm:h-64 rounded-2xl overflow-hidden border-2 border-white/10 bg-dark-950 shadow-2xl">
                      <img
                        src="/gokulkannan.jpg"
                        alt="Gokulkannan S - Python Developer"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* Name & Title Overlay info */}
                  <div className="mt-4 space-y-1">
                    <h3 className="text-xl font-bold text-white tracking-wide">
                      Gokulkannan S
                    </h3>
                    <p className="text-xs font-mono text-sky-400">
                      Python Developer | Data Analysis Enthusiast
                    </p>
                    <p className="text-[11px] text-zinc-400 font-mono">
                      B.Tech AI & DS • 7.53 CGPA
                    </p>
                  </div>

                  {/* Tech stack badge pills */}
                  <div className="flex flex-wrap justify-center gap-1.5 mt-3 pt-3 border-t border-white/[0.06] w-full">
                    {["Python", "Pandas", "NumPy", "Matplotlib", "AI & DS"].map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-dark-950 text-zinc-300 text-[10px] font-mono border border-white/[0.06]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                /* Code Snippet View */
                <div className="p-5 font-mono text-xs leading-relaxed space-y-2 overflow-x-auto text-zinc-300 min-h-[280px]">
                  <div className="text-zinc-500"># Developer Profile & Target Roles</div>
                  <div>
                    <span className="text-sky-400">developer</span> = &#123;
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-400">&quot;name&quot;</span>: <span className="text-emerald-300">&quot;Gokulkannan S&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-400">&quot;degree&quot;</span>: <span className="text-emerald-300">&quot;B.Tech AI & Data Science&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-400">&quot;cgpa&quot;</span>: <span className="text-amber-300">7.53</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-400">&quot;core_stack&quot;</span>: [<span className="text-sky-300">&quot;Python&quot;</span>, <span className="text-sky-300">&quot;Pandas&quot;</span>, <span className="text-sky-300">&quot;NumPy&quot;</span>],
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-400">&quot;target_roles&quot;</span>: [<span className="text-cyan-300">&quot;Python Developer&quot;</span>, <span className="text-cyan-300">&quot;Data Analyst&quot;</span>],
                  </div>
                  <div className="pl-4">
                    <span className="text-zinc-400">&quot;location&quot;</span>: <span className="text-emerald-300">&quot;Namakkal, Tamil Nadu&quot;</span>,
                  </div>
                  <div>&#125;</div>
                  <br />
                  <div className="text-zinc-500"># Ready for immediate joining</div>
                  <div>
                    <span className="text-sky-400">def</span> <span className="text-amber-300">get_status</span>():
                  </div>
                  <div className="pl-4">
                    <span className="text-sky-400">return</span> <span className="text-emerald-300">&quot;Ready for Entry-Level Opportunities&quot;</span>
                  </div>
                </div>
              )}

              {/* Status Footer */}
              <div className="p-3 bg-dark-950/90 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <div className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Candidate Profile</span>
                </div>
                <span className="text-zinc-500">Tamil Nadu, IN</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 flex justify-center">
          <button
            onClick={scrollToAbout}
            aria-label="Scroll down to About section"
            className="flex flex-col items-center gap-1 text-zinc-500 hover:text-zinc-300 transition-colors group"
          >
            <span className="text-[11px] font-mono tracking-widest uppercase">Explore</span>
            <ChevronDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
