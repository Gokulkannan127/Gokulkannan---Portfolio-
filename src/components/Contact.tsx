"use client";

import React, { useState } from "react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  Check, 
  Copy, 
  Github, 
  Linkedin, 
  MessageSquare,
  Sparkles,
  ArrowUpRight,
  CheckCircle2
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Prepare mailto link as direct working fallback
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Hello Gokulkannan,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n`
    );
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;

    // Trigger fallback open
    window.location.href = mailtoUrl;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 800);
  };

  return (
    <section id="contact" className="py-24 bg-dark-950 relative border-t border-white/[0.04]">
      {/* Background glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-sky-500/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 text-sky-300 font-mono text-xs mb-3 border border-sky-500/20">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-3">
            Let&apos;s Connect
          </h2>
          <p className="text-zinc-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Interested in discussing a project, opportunity, or collaboration? I&apos;d be happy to connect.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Author Card & Direct Info */}
          <div className="lg:col-span-5 space-y-4">
            {/* Candidate Card with Photo */}
            <div className="p-6 rounded-2xl bg-dark-900/90 border border-white/[0.08] flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border-2 border-sky-500/30 bg-dark-950 shrink-0 shadow-lg">
                <img
                  src="/gokulkannan.jpg"
                  alt="Gokulkannan S"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-white">Gokulkannan S</h3>
                <p className="text-xs text-sky-400 font-mono">Python Developer | Data Analyst</p>
                <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Available for Full-time Roles</span>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="p-6 rounded-2xl bg-dark-900/90 border border-white/[0.08] hover:border-sky-500/30 transition-all space-y-3">
              <div className="flex items-center justify-between">
                <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-400">
                  <Mail className="w-5 h-5" />
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-dark-950 border border-white/10 hover:border-sky-500/30 text-zinc-300 hover:text-white text-xs font-mono transition-all"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <div>
                <span className="text-xs font-mono text-zinc-400 block">Email Address</span>
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="text-sm sm:text-base font-semibold text-white hover:text-sky-300 transition-colors break-all"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>

            {/* Phone Card */}
            <div className="p-6 rounded-2xl bg-dark-900/90 border border-white/[0.08] hover:border-emerald-500/30 transition-all space-y-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 w-fit">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono text-zinc-400 block">Phone</span>
                <a
                  href={`tel:${PERSONAL_INFO.phone}`}
                  className="text-sm sm:text-base font-semibold text-white hover:text-emerald-300 transition-colors font-mono"
                >
                  {PERSONAL_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="p-6 rounded-2xl bg-dark-900/90 border border-white/[0.08] space-y-3">
              <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 w-fit">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono text-zinc-400 block">Location</span>
                <span className="text-sm sm:text-base font-semibold text-white">
                  {PERSONAL_INFO.location}
                </span>
              </div>
            </div>

            {/* Social Links Container */}
            <div className="p-6 rounded-2xl bg-dark-900/60 border border-white/[0.08] space-y-3">
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 block">
                Professional Networks
              </span>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-dark-950 border border-white/[0.06] hover:border-sky-500/30 text-zinc-200 hover:text-white transition-all text-xs font-mono group"
                >
                  <div className="flex items-center gap-2">
                    <Github className="w-4 h-4 text-sky-400" />
                    <span>GitHub</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-colors" />
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-dark-950 border border-white/[0.06] hover:border-sky-500/30 text-zinc-200 hover:text-white transition-all text-xs font-mono group"
                >
                  <div className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-sky-400" />
                    <span>LinkedIn</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Working Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-dark-900/90 border border-white/[0.08] shadow-xl backdrop-blur-md">
              <h3 className="text-xl font-bold text-white mb-2">
                Send a Direct Message
              </h3>
              <p className="text-zinc-400 text-xs sm:text-sm mb-6">
                Fill out the form below to send an email inquiry directly to Gokulkannan.
              </p>

              {submitSuccess && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Thank you! Your email client has been prepared with your message.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-zinc-300 mb-1.5">
                    Your Name <span className="text-sky-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. John Doe / Tech Recruiter"
                    className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all font-sans"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-zinc-300 mb-1.5">
                    Your Email Address <span className="text-sky-400">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. recruiter@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all font-sans"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-zinc-300 mb-1.5">
                    Message <span className="text-sky-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hello Gokulkannan, I came across your portfolio and would like to discuss an opportunity..."
                    className="w-full px-4 py-3 rounded-xl bg-dark-950 border border-white/10 text-white placeholder-zinc-500 text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all font-sans resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-dark-950 font-bold text-sm transition-all shadow-lg shadow-sky-500/20 hover:shadow-sky-500/30 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Opening Mail Client...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
