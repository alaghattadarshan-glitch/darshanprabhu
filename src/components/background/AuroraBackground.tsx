import React, { useState, useEffect } from 'react';

interface AuroraBackgroundProps {
  intensity?: 'hero' | 'section';
  className?: string;
}

export const AuroraBackground: React.FC<AuroraBackgroundProps> = ({
  intensity = 'hero',
  className = '',
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, []);

  const isHero = intensity === 'hero';

  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none overflow-hidden select-none z-0 ${className}`}
    >
      {/* ----------------------------------------------------
          LAYER 1 — WARM LINEN EDITORIAL GRADIENT (#FAF8F5 -> #F5EFEB)
         ---------------------------------------------------- */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5] via-[#F6F2EB] to-[#FAF8F5]" />

      {/* ----------------------------------------------------
          LAYER 2 — TWO GOLDEN CHAMPAGNE AMBIENT BLOOMS
         ---------------------------------------------------- */}
      <div
        className="absolute -top-[12%] -right-[8%] w-[650px] sm:w-[950px] lg:w-[1150px] h-[650px] sm:h-[950px] lg:h-[1150px] rounded-full blur-[140px] sm:blur-[190px] lg:blur-[230px] transition-opacity duration-1000"
        style={{
          background: isHero
            ? 'radial-gradient(circle, rgba(197, 160, 89, 0.12) 0%, rgba(150, 112, 70, 0.04) 45%, transparent 75%)'
            : 'radial-gradient(circle, rgba(197, 160, 89, 0.07) 0%, rgba(150, 112, 70, 0.02) 45%, transparent 75%)',
          animation: isVisible ? 'gold-drift-1 54s ease-in-out infinite alternate' : 'none',
          willChange: 'transform, opacity',
        }}
      />

      <div
        className="absolute -bottom-[15%] -left-[10%] w-[600px] sm:w-[900px] lg:w-[1100px] h-[600px] sm:h-[900px] lg:h-[1100px] rounded-full blur-[140px] sm:blur-[190px] lg:blur-[230px] transition-opacity duration-1000"
        style={{
          background: isHero
            ? 'radial-gradient(circle, rgba(232, 227, 217, 0.8) 0%, rgba(197, 160, 89, 0.06) 50%, transparent 75%)'
            : 'radial-gradient(circle, rgba(232, 227, 217, 0.5) 0%, rgba(197, 160, 89, 0.03) 50%, transparent 75%)',
          animation: isVisible ? 'gold-drift-2 60s ease-in-out infinite alternate' : 'none',
          willChange: 'transform, opacity',
        }}
      />

      {/* ----------------------------------------------------
          LAYER 3 — WARM DELICATE GRID AT ~3.5% OPACITY
         ---------------------------------------------------- */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(150, 112, 70, 0.6) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(150, 112, 70, 0.6) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 50%, black 20%, transparent 75%)',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 50%, black 20%, transparent 75%)',
        }}
      />

      {/* ----------------------------------------------------
          LAYER 4 — SOFT GOLDEN LIGHT RAY (Behind Portrait)
         ---------------------------------------------------- */}
      {isHero && (
        <div
          className="absolute top-0 left-[8%] sm:left-[12%] w-[400px] sm:w-[550px] h-[950px] pointer-events-none opacity-30"
          style={{
            background:
              'linear-gradient(135deg, rgba(197, 160, 89, 0.09) 0%, rgba(243, 239, 233, 0.05) 40%, transparent 75%)',
            filter: 'blur(90px)',
            transform: 'rotate(-20deg) translateY(-10%)',
          }}
        />
      )}
    </div>
  );
};
