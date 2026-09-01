import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, FileText, Linkedin, Instagram, Twitter, Github } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Hero: React.FC = () => {
  const triggerConfetti = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  return (
    <section id="home" className="pt-20 pb-12 md:py-20 min-h-[90vh] bg-slate-950 flex items-center relative overflow-hidden font-mono border-b border-slate-900/80">
      
      {/* Soft Background Spotlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[650px] h-[350px] sm:h-[450px] bg-cyan-500/8 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT: Portrait Anchor Frame (Color Image) + Centered Social Icons & Clickable University Block Below Photo */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-3.5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-[260px] sm:max-w-xs md:max-w-sm"
            >
              <div className="surface-card rounded-2xl p-3 border border-slate-800 shadow-2xl relative bg-slate-900/90">
                <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-slate-950">
                  <img
                    src="/assets/image/darshan-profile-dark.jpg"
                    alt="Darshan Prabhu K — Portrait"
                    className="w-full h-full object-cover object-center shadow-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-50" />
                </div>

                <div className="mt-2.5 px-1 flex items-center justify-between font-mono text-xs text-slate-300">
                  <span className="flex items-center gap-1.5 font-bold text-[11px] sm:text-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    Darshan Prabhu K
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-cyan-400 font-semibold">CS Engineering</span>
                </div>
              </div>
            </motion.div>

            {/* CENTERED TOUCH-FRIENDLY SOCIAL MEDIA ICONS DIRECTLY BELOW PROFILE PHOTO */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center justify-center w-full gap-3 pt-1 font-mono"
            >
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/darshan-prabhu-k-63275231b/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-full surface-card border border-slate-800 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 hover:scale-110 active:scale-95 transition-all shadow-md bg-slate-900/90"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/aradhya.__.16/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 rounded-full surface-card border border-slate-800 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 hover:scale-110 active:scale-95 transition-all shadow-md bg-slate-900/90"
                title="Instagram Profile"
              >
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>

              {/* Twitter / X */}
              <a
                href="https://x.com/AradhyaKdarshan"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="w-11 h-11 rounded-full surface-card border border-slate-800 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 hover:scale-110 active:scale-95 transition-all shadow-md bg-slate-900/90"
                title="Twitter / X Profile"
              >
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/alaghattadarshan-glitch"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-11 h-11 rounded-full surface-card border border-slate-800 flex items-center justify-center text-slate-300 hover:text-cyan-400 hover:border-cyan-400/50 hover:scale-110 active:scale-95 transition-all shadow-md bg-slate-900/90"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </motion.div>

            {/* CLICKABLE UNIVERSITY BLOCK DIRECTLY BELOW SOCIAL ICONS */}
            <motion.a
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              href="https://www.linkedin.com/school/sapthagiri-nps-university/posts/?feedView=all"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-[260px] sm:max-w-xs md:max-w-sm text-center py-2 px-3 rounded-xl bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 hover:border-cyan-400/50 transition-all shadow-md group block cursor-pointer"
            >
              <div className="font-mono font-extrabold text-xs sm:text-sm text-slate-100 group-hover:text-cyan-400 transition-colors uppercase tracking-wider">
                SAPTHAGIRI NPS UNIVERSITY
              </div>
              <div className="font-mono text-[10px] sm:text-[11px] text-slate-400 group-hover:text-slate-200 transition-colors font-medium">
                (BEYOND ACADEMICS)
              </div>
            </motion.a>
          </div>

          {/* RIGHT: High-Density Rich Visual Typography */}
          <div className="lg:col-span-7 space-y-5 text-left flex flex-col justify-center">
            
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-3"
            >
              {/* Prominent OPEN TO INTERNSHIPS Status */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800/80 font-mono text-[11px] sm:text-xs font-bold tracking-wider uppercase flex items-center gap-2 shadow-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  OPEN TO AI/ML & DATA SCIENCE INTERNSHIPS
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="px-2.5 py-1 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/80 font-mono text-[10px] sm:text-xs font-bold tracking-widest uppercase">
                  // SYSTEM PROFILE
                </span>
                <span className="px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800 font-mono text-[10px] sm:text-[11px]">
                  SAPTHAGIRI NPS UNIVERSITY
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tight font-mono uppercase leading-tight sm:leading-none break-words">
                HELLO, I'M<br />
                <span className="gradient-heading">DARSHAN PRABHU K</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4"
            >
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-cyan-400 font-mono uppercase tracking-wide">
                AI & DATA SCIENCE ENGINEER
              </h2>

              <p className="text-xs sm:text-sm md:text-base text-slate-300 leading-relaxed font-sans max-w-xl">
                Building intelligent, practical software products combining PuLP MILP optimization solvers, XGBoost quantile regressors, and high-performance full-stack architectures.
              </p>

              {/* Info Badges */}
              <div className="flex flex-wrap gap-2 font-mono text-[11px] sm:text-xs pt-1">
                <span className="px-3 py-1 rounded bg-slate-900 text-slate-200 border border-slate-800 font-semibold">
                  AI & OPTIMIZATION SOLVERS
                </span>
                <span className="px-3 py-1 rounded bg-slate-900 text-slate-200 border border-slate-800 font-semibold">
                  QUANTILE ML REGRESSION
                </span>
                <span className="px-3 py-1 rounded bg-slate-900 text-slate-200 border border-slate-800 font-semibold">
                  FULL-STACK ARCHITECTURE
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2 font-mono text-xs">
                <a
                  href="#projects"
                  className="px-6 py-3.5 font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2 uppercase tracking-wide min-h-[44px]"
                >
                  <span>EXPLORE PROJECTS</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>

                <a
                  href="/assets/resume/darshan-prabhu-resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={triggerConfetti}
                  className="px-6 py-3.5 font-bold text-slate-200 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition-all flex items-center justify-center gap-2 uppercase tracking-wide min-h-[44px]"
                >
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span>DOWNLOAD RESUME</span>
                </a>
              </div>
            </motion.div>

          </div>

        </div>
      </div>

    </section>
  );
};
