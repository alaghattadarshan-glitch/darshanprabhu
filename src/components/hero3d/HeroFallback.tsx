import React from 'react';

export const HeroFallback: React.FC = () => {
  return (
    <div className="w-full h-full min-h-[340px] flex items-center justify-center relative overflow-hidden pointer-events-none select-none">
      {/* Background radial glow */}
      <div className="absolute w-72 h-72 rounded-full bg-cyan-500/10 blur-[90px] animate-pulse" />
      <div className="absolute w-60 h-60 rounded-full bg-emerald-500/10 blur-[80px]" />

      {/* Futuristic concentric aura rings */}
      <div className="relative w-56 h-56 rounded-full border border-cyan-500/20 flex items-center justify-center animate-[spin_30s_linear_infinite]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f0ff]" />
        
        <div className="w-44 h-44 rounded-full border border-emerald-500/20 flex items-center justify-center animate-[spin_20s_linear_infinite_reverse]">
          <div className="absolute bottom-0 right-1/4 w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />

          {/* Central geometric core */}
          <div className="w-28 h-28 rounded-2xl border border-slate-700/80 bg-slate-900/60 backdrop-blur-md flex items-center justify-center transform rotate-45 shadow-2xl">
            <div className="w-16 h-16 rounded-xl border border-cyan-400/40 bg-cyan-950/40 flex items-center justify-center">
              <span className="w-4 h-4 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_12px_#10b981]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

