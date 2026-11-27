import React from 'react';
import { motion, useScroll } from 'framer-motion';

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#967046] via-[#C5A059] to-[#967046] origin-left z-[100] pointer-events-none opacity-90"
      style={{ scaleX: scrollYProgress }}
    />
  );
};
