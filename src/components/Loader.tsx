import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoaderProps {
  onComplete: () => void;
}

export const Loader: React.FC<LoaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Check if user prefers reduced motion or already loaded in this session
    const hasLoaded = sessionStorage.getItem('portfolio_loaded');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (hasLoaded || prefersReducedMotion) {
      onComplete();
      return;
    }

    // Progress counter animation
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          sessionStorage.setItem('portfolio_loaded', 'true');
          setTimeout(() => onComplete(), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    if (progress > 30 && progress <= 70) setStage(1);
    if (progress > 70) setStage(2);
  }, [progress]);

  const stagesText = [
    'INITIALIZING SYSTEM...',
    'DARSHAN PRABHU K',
    'AI / DATA / ENGINEERING'
  ];

  return (
    <motion.div
      exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center p-6 font-mono text-slate-100 select-none"
    >
      <div className="w-full max-w-md space-y-6 text-center">
        
        {/* Stage Text */}
        <div className="h-10 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.span
              key={stage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-xs sm:text-sm font-bold tracking-widest text-cyan-400 uppercase"
            >
              {stagesText[stage]}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Progress Bar Container */}
        <div className="relative w-full h-[2px] bg-slate-900 overflow-hidden rounded-full">
          <motion.div
            className="absolute top-0 left-0 bottom-0 bg-gradient-to-r from-cyan-400 to-emerald-400"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Percentage Counter */}
        <div className="flex justify-between items-center text-[10px] text-slate-400 tracking-wider">
          <span>PORTFOLIO OS v2.0</span>
          <span className="font-bold text-white">{progress}%</span>
        </div>

      </div>
    </motion.div>
  );
};
