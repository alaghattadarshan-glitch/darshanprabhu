import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FastForward } from 'lucide-react';

interface CinematicIntroProps {
  onComplete: () => void;
}

type CinematicAct = 'void' | 'name' | 'portrait' | 'transition';

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const [act, setAct] = useState<CinematicAct>('void');
  const [isExiting, setIsExiting] = useState<boolean>(false);
  const timersRef = useRef<NodeJS.Timeout[]>([]);

  // Immediate Safe Skip Handler
  const handleSkip = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    sessionStorage.setItem('portfolio_intro_seen', 'true');
    setIsExiting(true);
    setTimeout(() => {
      onComplete();
    }, 280);
  };

  useEffect(() => {
    // 1. Accessibility & Session check: Skip if already viewed in session or user prefers reduced motion
    const alreadySeen = sessionStorage.getItem('portfolio_intro_seen');
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (alreadySeen || prefersReducedMotion) {
      onComplete();
      return;
    }

    // 2. Keyboard listener: Escape triggers immediate skip
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // 3. Cinematic Timeline Rhythm (4 Acts, ~6.5s total, NO "PORTFOLIO" screen):
    // Act 01: The Void (0.0s - 0.8s)
    // Act 02: Full Name Reveal (0.8s - 3.4s)
    // Act 03: Original Portrait Emergence from Shadows (3.4s - 5.8s)
    // Act 04: Push-Through Transition to Live Hero (5.8s - 6.45s)
    const tName = setTimeout(() => {
      setAct('name');
    }, 800);

    const tPortrait = setTimeout(() => {
      setAct('portrait');
    }, 3400);

    const tTransition = setTimeout(() => {
      setAct('transition');
      setIsExiting(true);
      sessionStorage.setItem('portfolio_intro_seen', 'true');
      const tEnd = setTimeout(() => {
        onComplete();
      }, 650);
      timersRef.current.push(tEnd);
    }, 5800);

    timersRef.current = [tName, tPortrait, tTransition];

    return () => {
      timersRef.current.forEach(clearTimeout);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onComplete]);

  // Master filmic easing curve
  const easeFilmic = [0.16, 1, 0.3, 1] as const;

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="cinematic-canvas-root"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.14,
            filter: 'blur(12px)',
            transition: { duration: 0.65, ease: easeFilmic },
          }}
          className="fixed inset-0 z-[999] bg-[#000000] w-full h-[100dvh] min-h-[100dvh] overflow-hidden flex items-center justify-center select-none cursor-default font-sans"
        >
          {/* ========================================================
              ATMOSPHERIC FILM TEXTURE & CHOREOGRAPHED ILLUMINATION
             ======================================================== */}
          {/* Extremely Subtle Film Grain (No digital artifact clutter) */}
          <div
            className="absolute inset-0 opacity-[0.035] pointer-events-none mix-blend-screen"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='grain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23grain)'/%3E%3C/svg%3E")`,
            }}
          />

          {/* Central Theatrical Light Falloff (Soft silver/white luminance, never neon) */}
          <motion.div
            animate={{
              scale: act === 'portrait' ? 1.5 : 1,
              opacity: act === 'void' ? 0.08 : act === 'portrait' ? 0.22 : 0.16,
            }}
            transition={{ duration: 1.6, ease: easeFilmic }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[950px] h-[380px] sm:h-[600px] bg-gradient-to-tr from-slate-600/15 via-white/10 to-slate-400/10 blur-[180px] rounded-full pointer-events-none"
          />

          {/* Deep Outer Edge Vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.92)_85%)] pointer-events-none" />

          {/* ========================================================
              RESTRAINED SKIP INTRO ACTION (Top Right)
             ======================================================== */}
          <button
            onClick={handleSkip}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 px-3.5 py-1.5 min-h-[38px] rounded-full bg-black/60 hover:bg-neutral-900/80 border border-neutral-800/80 hover:border-neutral-500/60 text-[11px] sm:text-xs text-neutral-400 hover:text-white transition-all shadow-xl backdrop-blur-md flex items-center gap-2 group cursor-pointer active:scale-95"
            title="Press Escape or Click to Skip Intro"
          >
            <span className="font-medium tracking-wider uppercase">SKIP INTRO</span>
            <span className="hidden sm:inline text-neutral-600 font-mono text-[9px]">[ESC]</span>
            <FastForward className="w-3 h-3 text-neutral-400 group-hover:text-white group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* ========================================================
              ACT-BASED CINEMATIC SEQUENCE CONTAINER
             ======================================================== */}
          <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-center justify-center text-center px-4">
            <AnimatePresence mode="wait">
              {/* ----------------------------------------------------
                  ACT 01 — THE VOID (Darkness breathes)
                 ---------------------------------------------------- */}
              {act === 'void' && (
                <motion.div
                  key="act-void"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.4 } }}
                  className="flex items-center justify-center"
                >
                  {/* Subtle faint horizontal breathing hairline */}
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 80, opacity: 0.4 }}
                    transition={{ duration: 0.8, ease: easeFilmic }}
                    className="h-[1px] bg-gradient-to-r from-transparent via-neutral-500 to-transparent"
                  />
                </motion.div>
              )}

              {/* ----------------------------------------------------
                  ACT 02 — MY NAME (DARSHAN / PRABHU K Equal Typography)
                 ---------------------------------------------------- */}
              {act === 'name' && (
                <motion.div
                  key="act-name"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{
                    opacity: 0,
                    scale: 1.05,
                    filter: 'blur(14px)',
                    transition: { duration: 0.35, ease: easeFilmic },
                  }}
                  transition={{ duration: 1.0, ease: easeFilmic }}
                  className="flex flex-col items-center justify-center font-black tracking-tight sm:tracking-tighter uppercase text-center select-none w-full max-w-full px-2"
                >
                  {/* First Line: DARSHAN */}
                  <div className="overflow-hidden py-1">
                    <motion.h1
                      initial={{ opacity: 0, y: 40, filter: 'blur(20px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      transition={{ duration: 1.0, ease: easeFilmic }}
                      className="text-4xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-[0.92] text-white drop-shadow-[0_0_35px_rgba(255,255,255,0.35)]"
                    >
                      DARSHAN
                    </motion.h1>
                  </div>

                  {/* Second Line: PRABHU K (Identical Font, Size, Weight & Prominence) */}
                  <div className="overflow-hidden py-1">
                    <motion.h1
                      initial={{ opacity: 0, y: 40, filter: 'blur(20px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      transition={{ duration: 1.0, delay: 0.16, ease: easeFilmic }}
                      className="text-4xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-[0.92] text-white drop-shadow-[0_0_35px_rgba(255,255,255,0.35)] mt-1 sm:mt-2"
                    >
                      PRABHU K
                    </motion.h1>
                  </div>

                  {/* Understated Editorial Subline */}
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 0.65, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5, ease: easeFilmic }}
                    className="mt-5 sm:mt-8 flex flex-wrap justify-center items-center gap-2 sm:gap-3 text-[10px] sm:text-xs md:text-sm tracking-[0.18em] sm:tracking-[0.35em] text-neutral-400 font-mono uppercase px-2"
                  >
                    <span>COMPUTER SCIENCE</span>
                    <span className="w-1 h-1 rounded-full bg-neutral-400" />
                    <span>AI &amp; DATA SCIENCE</span>
                  </motion.div>
                </motion.div>
              )}

              {/* ----------------------------------------------------
                  ACT 03 — THE PORTRAIT (Original Portrait Emergence from Shadows)
                 ---------------------------------------------------- */}
              {act === 'portrait' && (
                <motion.div
                  key="act-portrait"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{
                    opacity: 0,
                    scale: 1.1,
                    filter: 'blur(12px)',
                    transition: { duration: 0.45, ease: easeFilmic },
                  }}
                  transition={{ duration: 0.9, ease: easeFilmic }}
                  className="relative flex flex-col items-center justify-center select-none w-full max-w-4xl px-4"
                >
                  {/* Subtle rim light behind portrait head */}
                  <div className="absolute w-[280px] sm:w-[480px] h-[280px] sm:h-[480px] rounded-full bg-gradient-to-tr from-neutral-600/25 via-white/12 to-neutral-500/15 blur-[100px] pointer-events-none" />

                  {/* Cinematic Portrait with Feathered Radial Vignette (No rectangular borders) */}
                  <motion.div
                    initial={{
                      opacity: 0,
                      scale: 0.95,
                      filter: 'brightness(0.35) contrast(1.2) blur(12px)',
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1.02,
                      filter: 'brightness(1.0) contrast(1.05) blur(0px)',
                    }}
                    transition={{ duration: 1.0, ease: easeFilmic }}
                    className="relative w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 rounded-full overflow-hidden"
                    style={{
                      WebkitMaskImage:
                        'radial-gradient(circle at 50% 40%, black 50%, rgba(0,0,0,0.85) 65%, transparent 80%)',
                      maskImage:
                        'radial-gradient(circle at 50% 40%, black 50%, rgba(0,0,0,0.85) 65%, transparent 80%)',
                    }}
                  >
                    <img
                      src="/assets/image/darshan-profile-dark.jpg"
                      alt="Darshan Prabhu K"
                      className="w-full h-full object-cover object-top"
                    />
                  </motion.div>

                  {/* Foreground Identity Typography Layered in Front */}
                  <motion.div
                    initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.8, delay: 0.25, ease: easeFilmic }}
                    className="relative z-10 -mt-5 sm:-mt-10 text-center px-4 max-w-full"
                  >
                    <h2 className="text-xl sm:text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tight uppercase drop-shadow-[0_4px_28px_rgba(0,0,0,0.95)]">
                      DARSHAN PRABHU K
                    </h2>
                    <p className="mt-1.5 sm:mt-2 text-[10px] sm:text-xs md:text-sm font-mono text-neutral-300 tracking-[0.16em] sm:tracking-[0.3em] uppercase drop-shadow">
                      SAPTHAGIRI NPS UNIVERSITY
                    </p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
