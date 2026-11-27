import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project, PROJECTS } from './data/projects';
import { CinematicIntro } from './components/intro/CinematicIntro';
import { ScrollProgress } from './components/ScrollProgress';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Expertise } from './components/Expertise';
import { SkillsSection } from './components/skills/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationTimeline } from './components/EducationTimeline';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';

export const App: React.FC = () => {
  const [introActive, setIntroActive] = useState(true);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleSelectProjectById = (projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) {
      setSelectedProject(found);
    }
  };

  const handleReplayIntro = () => {
    sessionStorage.removeItem('portfolio_intro_seen');
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIntroActive(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#141413] selection:bg-[#967046]/25 selection:text-[#141413] font-sans antialiased overflow-x-hidden">
      {/* Isolated Cinematic Opening Sequence (100% separate canvas, zero hero bleed-through) */}
      <AnimatePresence mode="wait">
        {introActive && (
          <CinematicIntro
            key="cinematic-intro-canvas"
            onComplete={() => setIntroActive(false)}
          />
        )}
      </AnimatePresence>

      {/* Main Portfolio Experience — Mounts cleanly after intro completes or on skip */}
      {!introActive && (
        <motion.div
          key="main-portfolio-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Global Scroll Progress */}
          <ScrollProgress />

          {/* Main Navigation */}
          <Navbar />

          <main>
            <Hero />
            <About />
            {/* System Expertise & Domains */}
            <Expertise onSelectProject={handleSelectProjectById} />
            {/* Skills, Architecture Clusters & Full Capabilities Toolkit */}
            <SkillsSection onSelectProject={handleSelectProjectById} />
            {/* Featured Projects */}
            <ProjectsSection onSelectProject={setSelectedProject} />
            {/* Engineering Journey, Academic Foundation, Philosophy & Credentials */}
            <EducationTimeline />
            {/* Contact & Transmission */}
            <Contact />
          </main>

          <Footer onReplayIntro={handleReplayIntro} />

          {/* Deep-Dive Project Modal */}
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        </motion.div>
      )}
    </div>
  );
};

export default App;
