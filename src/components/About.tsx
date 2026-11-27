import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Award, Compass, Terminal } from 'lucide-react';
import { AuroraBackground } from './background/AuroraBackground';

export const About: React.FC = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <section
      id="about"
      className="scroll-mt-20 relative bg-[#FAF8F5] border-t border-[#E8E3D9] overflow-x-clip font-sans py-20 lg:py-28 xl:py-32"
    >
      {/* Aurora Atmospheric Background */}
      <AuroraBackground intensity="section" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ========================================================
            DESKTOP & TABLET VIEW (>= 1024px): 2-COLUMN EDITORIAL
           ======================================================== */}
        <div className="hidden lg:grid grid-cols-12 gap-10 xl:gap-14 items-center">
          
          {/* ----------------------------------------------------
              LEFT COLUMN: PORTRAIT & OUTLINED NAME
             ---------------------------------------------------- */}
          <div className="col-span-5 flex items-center justify-center relative">
            
            {/* Outlined "DARSHAN" Word behind portrait */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[160%] flex items-center justify-center pointer-events-none select-none z-0 whitespace-nowrap">
              <span
                className="text-8xl xl:text-9xl 2xl:text-[10.5rem] font-black uppercase tracking-tight text-transparent font-mono opacity-[0.14]"
                style={{
                  WebkitTextStroke: '2px rgba(150, 112, 70, 0.4)',
                }}
              >
                DARSHAN
              </span>
            </div>

            {/* Soft Ambient Gold Halo behind shoulders */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/4 w-[340px] xl:w-[420px] h-[340px] xl:h-[420px] rounded-full bg-[radial-gradient(circle,rgba(197,160,89,0.18)_0%,rgba(150,112,70,0.06)_45%,transparent_70%)] blur-[70px] pointer-events-none z-0" />

            {/* Portrait Cutout with Bottom-Fade Mask */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.8, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              style={{
                WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 72%, transparent 98%)',
                maskImage: 'linear-gradient(to bottom, black 0%, black 72%, transparent 98%)',
              }}
              className="relative z-10 w-[340px] xl:w-[400px] aspect-[1145/1400] overflow-hidden"
            >
              <picture>
                <source
                  srcSet="/assets/image/darshan-about-cutout-desktop.webp"
                  type="image/webp"
                />
                <img
                  src="/assets/image/darshan-about-cutout.png"
                  alt="Darshan Prabhu K — Engineering Profile"
                  width={1145}
                  height={1400}
                  className="w-full h-full object-contain object-top"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </motion.div>
          </div>

          {/* ----------------------------------------------------
              RIGHT COLUMN: EDITORIAL NARRATIVE, SPEC CARDS & TERMINAL
             ---------------------------------------------------- */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="col-span-7 space-y-5 relative z-10"
          >
            {/* Clean Section Tag */}
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-[#967046] font-semibold tracking-widest uppercase">
                // ABOUT
              </span>
              <div className="h-px bg-[#E8E3D9] flex-1" />
            </div>

            {/* Headline */}
            <div>
              <h2 className="text-3xl xl:text-4xl font-extrabold text-[#141413] tracking-tight uppercase font-mono">
                DARSHAN PRABHU K
              </h2>
              <p className="text-sm font-mono text-[#967046] font-medium tracking-wide mt-1">
                B.E. COMPUTER SCIENCE ENGINEERING &bull; BENGALURU
              </p>
            </div>

            {/* Narrative Paragraphs */}
            <div className="space-y-2.5 text-[#48443F] text-sm xl:text-base leading-relaxed font-normal">
              <p>
                I am a Computer Science Engineering student at Sapthagiri NPS University. I combine core software engineering principles with data science, optimization solvers, and machine learning models to build production-ready applications.
              </p>
              <p className="text-[#66615A] text-xs xl:text-sm font-sans">
                Focused on translating theoretical optimization problems into low-latency production architectures — including mixed-integer linear programming (MILP) portion formulation, quantile regression risk forecasting, and multithreaded web systems.
              </p>
            </div>

            {/* Academic Spec Cards */}
            <div className="grid grid-cols-2 gap-3 font-mono text-xs pt-1">
              <div className="surface-card rounded-xl p-3.5 border border-[#E8E3D9] bg-white shadow-sm flex items-center justify-between hover:border-[#C5A059] transition-all">
                <div>
                  <span className="text-[#716D64] text-[10px] uppercase block tracking-wider">Institution</span>
                  <span className="text-[#141413] font-semibold">Sapthagiri NPS University</span>
                </div>
                <GraduationCap className="w-4 h-4 text-[#967046] shrink-0" />
              </div>

              <div className="surface-card rounded-xl p-3.5 border border-[#E8E3D9] bg-white shadow-sm flex items-center justify-between hover:border-[#C5A059] transition-all">
                <div>
                  <span className="text-[#716D64] text-[10px] uppercase block tracking-wider">Degree Program</span>
                  <span className="text-[#141413] font-semibold">B.E. Computer Science</span>
                </div>
                <BookOpen className="w-4 h-4 text-[#967046] shrink-0" />
              </div>

              <div className="surface-card rounded-xl p-3.5 border border-[#E8E3D9] bg-white shadow-sm flex items-center justify-between hover:border-[#C5A059] transition-all">
                <div>
                  <span className="text-[#716D64] text-[10px] uppercase block tracking-wider">Academic Performance</span>
                  <span className="text-[#967046] font-bold text-sm">CGPA 8.3</span>
                </div>
                <Award className="w-4 h-4 text-[#967046] shrink-0" />
              </div>

              <div className="surface-card rounded-xl p-3.5 border border-[#E8E3D9] bg-white shadow-sm flex items-center justify-between hover:border-[#C5A059] transition-all">
                <div>
                  <span className="text-[#716D64] text-[10px] uppercase block tracking-wider">Expected Graduation</span>
                  <span className="text-[#141413] font-semibold text-sm">Class of 2028</span>
                </div>
                <Compass className="w-4 h-4 text-[#967046] shrink-0" />
              </div>
            </div>

            {/* Interactive Code Terminal: intelligence.ts */}
            <div className="rounded-xl border border-[#2C2926] bg-[#141413] overflow-hidden font-mono text-xs shadow-2xl pt-0">
              <div className="px-3.5 py-2.5 bg-[#1C1A18] border-b border-[#2C2926] flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E06C75] inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E5C07B] inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#98C379] inline-block" />
                  <span className="text-[11px] text-[#C5A059] ml-2 font-mono flex items-center gap-1 font-medium">
                    <Terminal className="w-3 h-3 text-[#C5A059]" />
                    intelligence.ts
                  </span>
                </div>
                <span className="text-[10px] text-[#A69E93] font-medium tracking-wider">SYSTEM READY</span>
              </div>
              <div className="p-4 text-[11px] leading-relaxed overflow-x-auto text-[#FAF8F5]">
                <span className="text-[#716D64] italic block mb-1">/** System Initialize: Identity & Engineering Focus */</span>
                <span className="text-[#C5A059]">const</span> <span className="text-[#FAF8F5] font-semibold">darshan</span> = &#123;<br />
                &nbsp;&nbsp;<span className="text-[#A69E93]">role:</span> <span className="text-[#E8D8B8]">'Data Scientist & Full-Stack Engineer'</span>,<br />
                &nbsp;&nbsp;<span className="text-[#A69E93]">education:</span> <span className="text-[#E8D8B8]">'B.E. Computer Science Engineering'</span>,<br />
                &nbsp;&nbsp;<span className="text-[#A69E93]">institution:</span> <span className="text-[#E8D8B8]">'Sapthagiri NPS University, Bengaluru'</span>,<br />
                &nbsp;&nbsp;<span className="text-[#A69E93]">coreFocus:</span> [<span className="text-[#E8D8B8]">'Data Science'</span>, <span className="text-[#E8D8B8]">'Machine Learning'</span>, <span className="text-[#E8D8B8]">'Optimization Solvers'</span>, <span className="text-[#E8D8B8]">'Full-Stack'</span>],<br />
                &nbsp;&nbsp;<span className="text-[#A69E93]">philosophy:</span> <span className="text-[#E8D8B8]">'Consistency, discipline, and curiosity.'</span>,<br />
                &nbsp;&nbsp;<span className="text-[#A69E93]">objective:</span> <span className="text-[#E8D8B8]">'Extract patterns from chaos to build data-driven AI solutions.'</span><br />
                &#125;;
              </div>
            </div>

          </motion.div>

        </div>

        {/* ========================================================
            MOBILE VIEW (< 1024px)
           ======================================================== */}
        <div className="lg:hidden max-w-xl mx-auto space-y-6">
          {/* Section Header */}
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#967046] font-semibold tracking-widest uppercase">
              // ABOUT
            </span>
            <div className="h-px bg-[#E8E3D9] flex-1" />
          </div>

          {/* Mobile Portrait Cutout with Bottom-Fade Mask */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.8, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative w-64 sm:w-72 mx-auto aspect-[655/800] overflow-hidden"
            style={{
              WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 72%, transparent 98%)',
              maskImage: 'linear-gradient(to bottom, black 0%, black 72%, transparent 98%)',
            }}
          >
            <picture>
              <source
                media="(max-width: 640px)"
                srcSet="/assets/image/darshan-about-cutout-mobile.webp"
                type="image/webp"
              />
              <source
                srcSet="/assets/image/darshan-about-cutout-desktop.webp"
                type="image/webp"
              />
              <img
                src="/assets/image/darshan-about-cutout.png"
                alt="Darshan Prabhu K — Engineering Profile"
                width={655}
                height={800}
                className="w-full h-full object-contain object-top"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </motion.div>

          {/* Headline & Identity */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141413] tracking-tight uppercase font-mono">
              DARSHAN PRABHU K
            </h2>
            <p className="text-xs sm:text-sm font-mono text-[#967046] font-medium tracking-wide mt-1">
              B.E. COMPUTER SCIENCE ENGINEERING &bull; BENGALURU
            </p>
          </div>

          {/* Narrative Paragraphs */}
          <div className="space-y-3 text-[#48443F] text-sm leading-relaxed font-normal">
            <p>
              I am a Computer Science Engineering student at Sapthagiri NPS University. I combine core software engineering principles with data science, optimization solvers, and machine learning models to build production-ready applications.
            </p>
            <p className="text-[#66615A] text-xs font-sans">
              Focused on translating theoretical optimization problems into low-latency production architectures — including mixed-integer linear programming (MILP) portion formulation, quantile regression risk forecasting, and multithreaded web systems.
            </p>
          </div>

          {/* Academic Spec Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs pt-1">
            <div className="surface-card rounded-xl p-3 border border-[#E8E3D9] bg-white shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[#716D64] text-[10px] uppercase block tracking-wider">Institution</span>
                <span className="text-[#141413] font-semibold">Sapthagiri NPS University</span>
              </div>
              <GraduationCap className="w-5 h-5 text-[#967046] shrink-0" />
            </div>

            <div className="surface-card rounded-xl p-3 border border-[#E8E3D9] bg-white shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[#716D64] text-[10px] uppercase block tracking-wider">Degree Program</span>
                <span className="text-[#141413] font-semibold">B.E. Computer Science</span>
              </div>
              <BookOpen className="w-5 h-5 text-[#967046] shrink-0" />
            </div>

            <div className="surface-card rounded-xl p-3 border border-[#E8E3D9] bg-white shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[#716D64] text-[10px] uppercase block tracking-wider">Academic Performance</span>
                <span className="text-[#967046] font-bold text-sm">CGPA 8.3</span>
              </div>
              <Award className="w-5 h-5 text-[#967046] shrink-0" />
            </div>

            <div className="surface-card rounded-xl p-3 border border-[#E8E3D9] bg-white shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[#716D64] text-[10px] uppercase block tracking-wider">Expected Graduation</span>
                <span className="text-[#141413] font-semibold text-sm">Class of 2028</span>
              </div>
              <Compass className="w-5 h-5 text-[#967046] shrink-0" />
            </div>
          </div>

          {/* Interactive Code Terminal on Mobile */}
          <div className="rounded-xl border border-[#2C2926] bg-[#141413] overflow-hidden font-mono text-xs shadow-xl">
            <div className="px-3 py-2 bg-[#1C1A18] border-b border-[#2C2926] flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E06C75] inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E5C07B] inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#98C379] inline-block" />
                <span className="text-[10px] text-[#C5A059] ml-1.5 font-mono font-medium">intelligence.ts</span>
              </div>
              <span className="text-[9px] text-[#A69E93] font-medium">SYSTEM READY</span>
            </div>
            <div className="p-3 text-[10px] leading-relaxed overflow-x-auto text-[#FAF8F5]">
              <span className="text-[#C5A059]">const</span> <span className="text-[#FAF8F5] font-semibold">darshan</span> = &#123;<br />
              &nbsp;&nbsp;<span className="text-[#A69E93]">role:</span> <span className="text-[#E8D8B8]">'Data Scientist & Analyst'</span>,<br />
              &nbsp;&nbsp;<span className="text-[#A69E93]">institution:</span> <span className="text-[#E8D8B8]">'Sapthagiri NPS University'</span>,<br />
              &nbsp;&nbsp;<span className="text-[#A69E93]">coreFocus:</span> [<span className="text-[#E8D8B8]">'AI'</span>, <span className="text-[#E8D8B8]">'Data Science'</span>, <span className="text-[#E8D8B8]">'Full-Stack'</span>],<br />
              &nbsp;&nbsp;<span className="text-[#A69E93]">objective:</span> <span className="text-[#E8D8B8]">'Extract patterns from chaos.'</span><br />
              &#125;;
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
