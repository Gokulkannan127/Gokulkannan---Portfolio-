"use client";

import React, { useState } from "react";
import { 
  BarChart3, 
  TrendingUp, 
  ShieldCheck, 
  KeyRound, 
  Lock, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  RefreshCw,
  Database,
  PieChart
} from "lucide-react";

export function RestaurantEDAVisual() {
  const [activeTab, setActiveTab] = useState<"ratings" | "pricing" | "delivery">("ratings");

  const cityRatings = [
    { city: "Bangalore", rating: 4.2, records: "2,450" },
    { city: "Chennai", rating: 4.1, records: "1,820" },
    { city: "Delhi NCR", rating: 3.9, records: "3,110" },
    { city: "Mumbai", rating: 4.0, records: "2,120" },
  ];

  const priceTiers = [
    { tier: "Tier 1 ($)", percentage: 42, color: "bg-sky-500" },
    { tier: "Tier 2 ($$)", percentage: 34, color: "bg-cyan-400" },
    { tier: "Tier 3 ($$$)", percentage: 18, color: "bg-emerald-400" },
    { tier: "Tier 4 ($$$$)", percentage: 6, color: "bg-amber-400" },
  ];

  return (
    <div className="w-full bg-dark-900/90 rounded-xl border border-white/[0.08] p-4 text-xs font-mono select-none overflow-hidden">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-sky-500 animate-pulse"></div>
          <span className="text-zinc-200 font-semibold tracking-wide">EDA_PIPELINE: 9,500+ RECORDS</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] bg-sky-950/60 text-sky-300 px-2 py-0.5 rounded border border-sky-500/30">
          <Database className="w-3 h-3" />
          <span>Pandas • Matplotlib</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1.5 mb-3 bg-dark-950 p-1 rounded-lg border border-white/[0.04]">
        <button
          onClick={() => setActiveTab("ratings")}
          className={`flex-1 py-1 px-2 rounded text-[11px] transition-colors ${
            activeTab === "ratings" ? "bg-sky-500/20 text-sky-300 font-medium border border-sky-500/30" : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          City Ratings
        </button>
        <button
          onClick={() => setActiveTab("pricing")}
          className={`flex-1 py-1 px-2 rounded text-[11px] transition-colors ${
            activeTab === "pricing" ? "bg-sky-500/20 text-sky-300 font-medium border border-sky-500/30" : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          Price Tiers
        </button>
        <button
          onClick={() => setActiveTab("delivery")}
          className={`flex-1 py-1 px-2 rounded text-[11px] transition-colors ${
            activeTab === "delivery" ? "bg-sky-500/20 text-sky-300 font-medium border border-sky-500/30" : "text-zinc-400 hover:text-zinc-200"
          }`}
        >
          Delivery Impact
        </button>
      </div>

      {/* View Content */}
      {activeTab === "ratings" && (
        <div className="space-y-2 py-1">
          {cityRatings.map((item) => (
            <div key={item.city} className="space-y-1">
              <div className="flex justify-between text-zinc-300 text-[11px]">
                <span>{item.city} ({item.records} records)</span>
                <span className="text-sky-400 font-bold">{item.rating} ★</span>
              </div>
              <div className="h-2 w-full bg-dark-950 rounded-full overflow-hidden border border-white/[0.04]">
                <div 
                  className="h-full bg-gradient-to-r from-sky-500 to-cyan-400 rounded-full" 
                  style={{ width: `${(item.rating / 5) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "pricing" && (
        <div className="space-y-2.5 py-1">
          <div className="text-zinc-400 text-[11px] mb-1">Price Range Distribution (1 to 4):</div>
          {priceTiers.map((tier) => (
            <div key={tier.tier} className="space-y-1">
              <div className="flex justify-between text-zinc-300 text-[11px]">
                <span>{tier.tier}</span>
                <span className="font-semibold text-zinc-200">{tier.percentage}%</span>
              </div>
              <div className="h-2 w-full bg-dark-950 rounded-full overflow-hidden border border-white/[0.04]">
                <div className={`h-full ${tier.color} rounded-full`} style={{ width: `${tier.percentage * 2}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "delivery" && (
        <div className="grid grid-cols-2 gap-2 py-1">
          <div className="p-2.5 rounded-lg bg-dark-950 border border-emerald-500/20 text-center">
            <span className="text-zinc-400 block text-[10px]">Online Delivery</span>
            <span className="text-emerald-400 text-base font-bold">4.18 ★</span>
            <span className="text-[10px] text-zinc-500 block">+0.42 rating boost</span>
          </div>
          <div className="p-2.5 rounded-lg bg-dark-950 border border-zinc-700/40 text-center">
            <span className="text-zinc-400 block text-[10px]">Dine-in Only</span>
            <span className="text-zinc-300 text-base font-bold">3.76 ★</span>
            <span className="text-[10px] text-zinc-500 block">Baseline average</span>
          </div>
        </div>
      )}

      {/* Footer info */}
      <div className="mt-3 pt-2.5 border-t border-white/[0.04] flex items-center justify-between text-[10px] text-zinc-400">
        <span>Dataset Size: 9,500+ records</span>
        <span className="text-emerald-400 flex items-center gap-1">
          <TrendingUp className="w-3 h-3" />
          Cleaned & Aggregated
        </span>
      </div>
    </div>
  );
}

export function PasswordManagerVisual() {
  const [copied, setCopied] = useState(false);
  const [token, setToken] = useState("k9#Xm$8Q!vP2wZ@1");

  const generateNew = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%^&*";
    let res = "";
    for (let i = 0; i < 16; i++) {
      res += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setToken(res);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(token);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full bg-dark-900/90 rounded-xl border border-white/[0.08] p-4 text-xs font-mono select-none">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-3 mb-3">
        <div className="flex items-center gap-2">
          <Lock className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-zinc-200 font-semibold tracking-wide">SECURE_VAULT.JSON</span>
        </div>
        <span className="text-[10px] bg-emerald-950/60 text-emerald-300 px-2 py-0.5 rounded border border-emerald-500/30">
          secrets module
        </span>
      </div>

      {/* Generator block */}
      <div className="bg-dark-950 p-2.5 rounded-lg border border-white/[0.06] mb-3">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-zinc-400 text-[10px] flex items-center gap-1">
            <KeyRound className="w-3 h-3 text-emerald-400" />
            High-Entropy Generator
          </span>
          <button 
            onClick={generateNew}
            className="text-zinc-400 hover:text-emerald-400 transition-colors flex items-center gap-1 text-[10px]"
            title="Generate New"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Regenerate</span>
          </button>
        </div>
        <div className="flex items-center justify-between bg-dark-900 px-2.5 py-1.5 rounded border border-emerald-500/20">
          <span className="text-emerald-300 font-semibold tracking-wider">{token}</span>
          <button
            onClick={handleCopy}
            className="text-[10px] text-zinc-300 hover:text-white bg-dark-800 px-2 py-0.5 rounded border border-white/10"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
      </div>

      {/* Encrypted JSON preview */}
      <div className="space-y-1 text-[11px] text-zinc-400 bg-dark-950/70 p-2 rounded border border-white/[0.04]">
        <div className="text-zinc-500">// encrypted_vault.json snippet</div>
        <div className="text-zinc-300">
          <span className="text-sky-400">&quot;github.com&quot;</span>: &#123;
        </div>
        <div className="pl-3">
          <span className="text-zinc-400">&quot;user&quot;</span>: <span className="text-amber-300">&quot;gokulkannan127&quot;</span>,
        </div>
        <div className="pl-3">
          <span className="text-zinc-400">&quot;payload&quot;</span>: <span className="text-emerald-300">&quot;gAAAAABm...[AES/ENC]&quot;</span>
        </div>
        <div className="text-zinc-300">&#125;</div>
      </div>

      {/* Security Status */}
      <div className="mt-3 pt-2.5 border-t border-white/[0.04] flex items-center justify-between text-[10px] text-zinc-400">
        <span className="flex items-center gap-1 text-emerald-400">
          <ShieldCheck className="w-3 h-3" />
          Encrypted Storage
        </span>
        <span>CRUD Operations Active</span>
      </div>
    </div>
  );
}

export function ResumeAnalyzerVisual() {
  return (
    <div className="w-full bg-dark-900/90 rounded-xl border border-white/[0.08] p-4 text-xs font-mono select-none">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-3 mb-3">
        <div className="flex items-center gap-2">
          <FileText className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-zinc-200 font-semibold tracking-wide">RESUME_PARSER.FLASK</span>
        </div>
        <span className="text-[10px] bg-cyan-950/60 text-cyan-300 px-2 py-0.5 rounded border border-cyan-500/30">
          MySQL + Python
        </span>
      </div>

      {/* Score gauge */}
      <div className="bg-dark-950 p-2.5 rounded-lg border border-white/[0.06] mb-3 flex items-center justify-between">
        <div>
          <span className="text-zinc-400 text-[10px] block">Role Match Score</span>
          <span className="text-lg font-bold text-cyan-300">88%</span>
          <span className="text-[10px] text-emerald-400 block">Target: Python Developer</span>
        </div>
        <div className="h-10 w-10 rounded-full border-2 border-cyan-400 flex items-center justify-center bg-cyan-950/40 text-cyan-300 font-bold text-[11px]">
          88%
        </div>
      </div>

      {/* Extracted Skills vs Missing Skills */}
      <div className="space-y-2 text-[11px]">
        <div>
          <span className="text-zinc-400 text-[10px] flex items-center gap-1 mb-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            Detected Skills
          </span>
          <div className="flex flex-wrap gap-1">
            {["Python", "Pandas", "Flask", "MySQL", "Data Structures"].map((skill) => (
              <span key={skill} className="px-1.5 py-0.5 rounded bg-emerald-950/50 text-emerald-300 border border-emerald-500/20 text-[10px]">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <span className="text-zinc-400 text-[10px] flex items-center gap-1 mb-1">
            <AlertCircle className="w-3 h-3 text-amber-400" />
            Recommended Additions
          </span>
          <div className="flex flex-wrap gap-1">
            {["REST APIs", "Unit Testing"].map((skill) => (
              <span key={skill} className="px-1.5 py-0.5 rounded bg-amber-950/40 text-amber-300 border border-amber-500/20 text-[10px]">
                +{skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-3 pt-2.5 border-t border-white/[0.04] flex items-center justify-between text-[10px] text-zinc-400">
        <span>PDF Extractor: Active</span>
        <span className="text-cyan-400 flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          Job Role Match
        </span>
      </div>
    </div>
  );
}
