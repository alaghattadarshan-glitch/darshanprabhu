import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, FileText, Linkedin, Instagram, Twitter, Github, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { AuroraBackground } from './background/AuroraBackground';

export const Hero: React.FC = () => {
  const triggerConfetti = () => {
    confetti({
      particleCount: 40,
      spread: 55,
      origin: { y: 0.6 },
      colors: ['#967046', '#C5A059', '#141413', '#FAF8F5']
    });
  };

  const typewriterTexts = [
    'Data Scientist & Analyst',
    'Artificial Intelligence Specialist',
    'Prompt Engineering Expert',
    'Transforming Data into Intelligence'
  ];

  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = typewriterTexts[currentIndex];
    const typingSpeed = isDeleting ? 35 : 75;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % typewriterTexts.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentIndex]);

  return (
    <section
      id="home"
      className="scroll-mt-20 pt-20 pb-16 md:py-24 min-h-[90vh] bg-[#FAF8F5] flex items-center relative overflow-hidden font-mono border-b border-[#E8E3D9]"
    >
      {/* ========================================================
          WARM LINEN & GOLDEN AMBIENT LIGHT FIELD
         ======================================================== */}
      <AuroraBackground intensity="hero" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* ========================================================
              LEFT COLUMN: Original Portrait Anchor Frame + Centered Socials
             ======================================================== */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-[260px] sm:max-w-xs md:max-w-sm"
            >
              <div className="surface-card rounded-2xl p-3 border border-[#E8E3D9] shadow-xl relative bg-white">
                <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-[#F3EFE9]">
                  <img
                    src="/assets/image/darshan-profile-dark.jpg"
                    alt="Darshan Prabhu K — Portrait"
                    className="w-full h-full object-cover object-center shadow-md"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-50" />
                </div>

                <div className="mt-3 px-1 flex items-center justify-between font-mono text-xs">
                  <span className="flex items-center gap-2 font-bold text-[#141413] text-[11px] sm:text-xs">
                    <span className="w-2 h-2 rounded-full bg-[#967046] inline-block shadow-sm shadow-[#967046]/50" />
                    Darshan Prabhu K
                  </span>
                  <span className="text-[10px] sm:text-[11px] text-[#967046] font-semibold">B.E. Computer Science</span>
                </div>
              </div>
            </motion.div>

            {/* TOUCH-FRIENDLY SOCIAL MEDIA ICONS */}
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
                className="w-11 h-11 rounded-full surface-card border border-[#E8E3D9] flex items-center justify-center text-[#66615A] hover:text-[#967046] hover:border-[#967046] hover:scale-105 active:scale-95 transition-all shadow-sm bg-white"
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
                className="w-11 h-11 rounded-full surface-card border border-[#E8E3D9] flex items-center justify-center text-[#66615A] hover:text-[#967046] hover:border-[#967046] hover:scale-105 active:scale-95 transition-all shadow-sm bg-white"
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
                className="w-11 h-11 rounded-full surface-card border border-[#E8E3D9] flex items-center justify-center text-[#66615A] hover:text-[#967046] hover:border-[#967046] hover:scale-105 active:scale-95 transition-all shadow-sm bg-white"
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
                className="w-11 h-11 rounded-full surface-card border border-[#E8E3D9] flex items-center justify-center text-[#66615A] hover:text-[#967046] hover:border-[#967046] hover:scale-105 active:scale-95 transition-all shadow-sm bg-white"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </motion.div>

            {/* Clickable University Block */}
            <motion.a
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              href="https://www.linkedin.com/school/sapthagiri-nps-university/posts/?feedView=all"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full max-w-[260px] sm:max-w-xs md:max-w-sm text-center py-2.5 px-3 rounded-xl bg-white hover:bg-[#F3EFE9] border border-[#E8E3D9] hover:border-[#967046]/60 transition-all shadow-sm group block cursor-pointer"
            >
              <div className="font-mono font-bold text-xs sm:text-sm text-[#141413] group-hover:text-[#967046] transition-colors uppercase tracking-wider">
                SAPTHAGIRI NPS UNIVERSITY
              </div>
              <div className="font-mono text-[10px] sm:text-[11px] text-[#716D64] group-hover:text-[#141413] transition-colors font-medium">
                BENGALURU &bull; BEYOND ACADEMICS
              </div>
            </motion.a>
          </div>

          {/* ========================================================
              RIGHT COLUMN: Editorial Fashion-Tech Typography & CTAs
             ======================================================== */}
          <div className="lg:col-span-7 space-y-6 text-left flex flex-col justify-center max-w-full">
            
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-3.5 max-w-full"
            >
              {/* Editorial Eyebrow with Golden Bronze Accent */}
              <div className="flex flex-wrap items-center gap-2 max-w-full">
                <span className="text-[11px] sm:text-xs font-mono font-bold tracking-[0.25em] uppercase text-[#967046]">
                  &mdash; ONE SYSTEM. AI MODELS &amp; FULL-STACK ARCHITECTURE.
                </span>
              </div>

              {/* Status Pill */}
              <div className="flex flex-wrap items-center gap-2 pt-0.5 max-w-full">
                <span className="px-3 py-1 rounded-full bg-white text-[#141413] border border-[#E8E3D9] font-mono text-[10px] sm:text-xs font-semibold tracking-wider uppercase flex items-center gap-2 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#967046] inline-block shadow-sm shadow-[#967046]/50" />
                  <span>OPEN TO AI/ML &amp; DATA SCIENCE INTERNSHIPS</span>
                </span>
                <span className="px-2.5 py-1 rounded bg-[#F3EFE9] text-[#716D64] border border-[#E8E3D9] font-mono text-[10px] sm:text-[11px]">
                  CLASS OF 2028
                </span>
              </div>

              {/* Editorial Luxury Headline: Playfair Display Italic */}
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[4.8rem] font-bold text-[#141413] tracking-tight leading-[1.04] font-sans">
                Darshan Prabhu K.
                <span className="block font-serif italic font-normal text-[#967046] mt-1 sm:mt-2 text-3xl sm:text-5xl md:text-6xl lg:text-[4.2rem]">
                  Engineering without guesswork.
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 max-w-full"
            >
              {/* Typewriter Subtitle */}
              <div className="space-y-1">
                <div className="text-xs sm:text-sm font-mono text-[#66615A] flex items-center gap-2 min-h-[24px]">
                  <span className="text-[#967046] font-bold">&mdash;</span>
                  <span className="text-[#141413] font-semibold">{currentText}</span>
                  <span className="w-1.5 h-4 bg-[#967046] animate-pulse inline-block" />
                </div>
              </div>

              <p className="text-xs sm:text-sm md:text-base text-[#48443F] leading-relaxed font-sans max-w-xl font-normal">
                Building intelligent, practical software products combining mathematical optimization solvers, machine learning regressors, and high-performance full-stack architectures.
              </p>

              {/* Info Badges */}
              <div className="flex flex-wrap gap-2 font-mono text-[11px] sm:text-xs pt-1 max-w-full">
                <span className="px-3 py-1 rounded-lg bg-white text-[#141413] border border-[#E8E3D9] font-semibold shadow-xs">
                  AI &amp; OPTIMIZATION SOLVERS
                </span>
                <span className="px-3 py-1 rounded-lg bg-white text-[#141413] border border-[#E8E3D9] font-semibold shadow-xs">
                  QUANTILE ML REGRESSION
                </span>
                <span className="px-3 py-1 rounded-lg bg-white text-[#141413] border border-[#E8E3D9] font-semibold shadow-xs">
                  FULL-STACK ARCHITECTURE
                </span>
              </div>

              {/* Action CTAs: High Contrast Solid Black & Warm Linen */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2 font-mono text-xs">
                <a
                  href="#projects"
                  className="px-6 py-3.5 font-bold text-[#FAF8F5] bg-[#141413] hover:bg-[#2C2926] rounded-xl transition-all shadow-md flex items-center justify-center gap-2 uppercase tracking-wide min-h-[44px] group border border-[#141413]"
                >
                  <span>EXPLORE PROJECTS</span>
                  <ArrowDownRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
                </a>

                <a
                  href="/assets/resume/darshan-prabhu-resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={triggerConfetti}
                  className="px-6 py-3.5 font-bold text-[#141413] bg-white hover:bg-[#F3EFE9] border border-[#E8E3D9] hover:border-[#967046] rounded-xl transition-all flex items-center justify-center gap-2 uppercase tracking-wide min-h-[44px] shadow-sm"
                >
                  <FileText className="w-4 h-4 text-[#967046]" />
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
