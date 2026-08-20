"use client";

import React, { useState, useRef, useEffect } from "react";
import { PERSONAL_INFO, PROJECTS, SKILL_CATEGORIES } from "@/data/portfolioData";
import { Terminal, Send, X, CornerDownLeft, Sparkles } from "lucide-react";

export default function TerminalWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<Array<{ command: string; output: string[] }>>([
    {
      command: "init",
      output: [
        "GK-Python-CLI [Version 1.0.0] - Gokulkannan S Interactive Environment",
        "Type 'help' to view available commands, or click the quick pills below.",
      ],
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [history, isOpen]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    let res: string[] = [];

    switch (trimmed) {
      case "help":
        res = [
          "Available Commands:",
          "  • 'skills'     - List all verified technical skills by category",
          "  • 'projects'   - Show summary of 3 featured practical projects",
          "  • 'education'  - Display academic qualifications (B.Tech, HSC, SSLC)",
          "  • 'certs'      - List 7 verified certifications",
          "  • 'contact'    - View direct email, phone, location & profiles",
          "  • 'clear'      - Clear the console terminal",
        ];
        break;
      case "skills":
        res = [
          "Technical Skills (Verified):",
          ...SKILL_CATEGORIES.map(
            (c) => `  [${c.title}]: ${c.skills.join(", ")}`
          ),
        ];
        break;
      case "projects":
        res = [
          "Featured Projects (3):",
          ...PROJECTS.map(
            (p) => `  • Project ${p.number}: ${p.title} (${p.category}) -> Tech: ${p.tech.join(", ")}`
          ),
        ];
        break;
      case "education":
        res = [
          "Education Background:",
          "  • B.Tech (AI & Data Science) - Adithya Institute of Technology, Anna University | 7.53 CGPA",
          "  • HSC - Govt Boys Hr Sec School, Komarapalayam | 72%",
          "  • SSLC - Govt High School, Vemankattuvalasu | 75%",
        ];
        break;
      case "certs":
        res = [
          "Certifications (7):",
          "  • Basics of Python (Infosys)",
          "  • Python Clean Coding (Infosys)",
          "  • Python Certification (Upskill)",
          "  • Data Analysis using Python (Cognifyz Technologies)",
          "  • Gen AI Powered Data Analytics (Tata Forage)",
          "  • Introduction to Cybersecurity (Cisco)",
          "  • Internet of Things (Cisco)",
        ];
        break;
      case "contact":
        res = [
          "Contact Gokulkannan S:",
          `  • Email:    ${PERSONAL_INFO.email}`,
          `  • Phone:    ${PERSONAL_INFO.phoneDisplay}`,
          `  • Location: ${PERSONAL_INFO.location}`,
          `  • GitHub:   ${PERSONAL_INFO.github}`,
          `  • LinkedIn: ${PERSONAL_INFO.linkedin}`,
        ];
        break;
      case "clear":
        setHistory([]);
        setInputVal("");
        return;
      default:
        if (trimmed === "") return;
        res = [`Command not found: '${trimmed}'. Type 'help' for valid options.`];
    }

    setHistory((prev) => [...prev, { command: cmd, output: res }]);
    setInputVal("");
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      handleCommand(inputVal);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-dark-900/95 hover:bg-dark-850 text-sky-400 border border-sky-500/30 shadow-xl shadow-black/50 text-xs font-mono backdrop-blur-md hover:scale-105 transition-all"
        >
          <Terminal className="w-4 h-4 text-emerald-400" />
          <span className="text-zinc-200">Terminal REPL</span>
        </button>
      ) : (
        <div className="w-[340px] sm:w-[460px] h-[360px] rounded-2xl bg-dark-950/95 border border-sky-500/30 shadow-2xl flex flex-col overflow-hidden backdrop-blur-xl animate-in zoom-in-95 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-dark-900 border-b border-white/[0.08]">
            <div className="flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-xs font-mono font-bold text-zinc-300">python_repl ~ gk-env</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-zinc-400 hover:text-white rounded"
              aria-label="Close terminal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Command Pills */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-dark-900/50 border-b border-white/[0.04] overflow-x-auto text-[10px] font-mono">
            <span className="text-zinc-500">Quick:</span>
            {["skills", "projects", "education", "certs", "contact", "clear"].map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleCommand(cmd)}
                className="px-2 py-0.5 rounded bg-dark-850 hover:bg-sky-500/20 text-zinc-300 hover:text-sky-300 border border-white/[0.06] transition-colors shrink-0"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Output log */}
          <div className="flex-1 p-3.5 overflow-y-auto font-mono text-xs text-zinc-300 space-y-2 select-text">
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                {item.command !== "init" && (
                  <div className="flex items-center gap-1.5 text-sky-400">
                    <span className="text-emerald-400">&gt;&gt;&gt;</span>
                    <span>{item.command}</span>
                  </div>
                )}
                <div className="text-zinc-300 space-y-0.5 pl-2 border-l border-white/[0.06]">
                  {item.output.map((line, lIdx) => (
                    <div key={lIdx} className="leading-relaxed">
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Input Prompt Form */}
          <form onSubmit={onSubmit} className="p-2.5 bg-dark-900 border-t border-white/[0.08] flex items-center gap-2">
            <span className="text-emerald-400 font-mono text-xs font-bold pl-2">&gt;&gt;&gt;</span>
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="type 'help' or command..."
              className="flex-1 bg-transparent text-xs font-mono text-white placeholder-zinc-500 focus:outline-none"
            />
            <button
              type="submit"
              className="p-1.5 bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 rounded border border-sky-500/30"
              aria-label="Execute command"
            >
              <CornerDownLeft className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
