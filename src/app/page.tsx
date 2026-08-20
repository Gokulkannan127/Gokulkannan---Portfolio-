"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import ProjectModal from "@/components/ProjectModal";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import CurrentFocus from "@/components/CurrentFocus";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ResumeModal from "@/components/ResumeModal";
import { Project } from "@/types";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <main className="min-h-screen bg-dark-950 text-zinc-100 relative selection:bg-sky-500/30 selection:text-sky-300">
      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <Hero onOpenResume={() => setIsResumeOpen(true)} />
      <About />
      <Skills />
      <Projects onSelectProject={(project) => setSelectedProject(project)} />
      <Experience />
      <Education />
      <Certifications />
      <CurrentFocus />
      <Contact />
      <Footer />

      {/* Interactive Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Complete Resume Modal (Accessed solely via the Home page's 'View Full Resume' button) */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </main>
  );
}
