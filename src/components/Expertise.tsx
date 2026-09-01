import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Database, Sparkles, Code2, Activity, ArrowRight } from 'lucide-react';

export const Expertise: React.FC = () => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const areas = [
    {
      title: 'ARTIFICIAL INTELLIGENCE',
      desc: 'PuLP MILP optimization solvers, constraint programming, and zero-kitchen-footprint meal portioning models.',
      icon: Brain,
      projects: ['AI Diet Corner Prototype']
    },
    {
      title: 'MACHINE LEARNING',
      desc: 'XGBoost quantile regression modeling, dynamic percentile cutoff forecasting, and statistical feature engineering.',
      icon: Cpu,
      projects: ['RankPilot KCET']
    },
    {
      title: 'DATA SCIENCE & ANALYTICS',
      desc: 'Condition-aware group-median imputation, data cleaning pipelines, and statistical meteorological visualization.',
      icon: Database,
      projects: ['Climate Condition Analysis']
    },
    {
      title: 'GENERATIVE & AGENTIC AI',
      desc: 'Designing prompt architecture and autonomous multi-agent task workflows.',
      icon: Sparkles,
      projects: ['AI Diet Corner Prototype']
    },
    {
      title: 'FULL-STACK DEVELOPMENT',
      desc: 'High-performance React SPAs, Web Workers multithreading, and RESTful FastAPI backends.',
      icon: Code2,
      projects: ['AlgoArena', 'RankPilot KCET']
    },
    {
      title: 'REAL-TIME SYSTEMS',
      desc: 'Bi-directional Socket.IO alert broadcasting and rule-based natural language emergency triage.',
      icon: Activity,
      projects: ['Smart Emergency Response System', 'AlgoArena']
    }
  ];

  return (
    <section id="expertise" className="py-24 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-8">
          <span className="font-mono text-xs text-cyan-400 font-bold tracking-widest">// EXPERTISE</span>
          <div className="h-px bg-slate-800 flex-1" />
        </div>

        <div className="mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase font-mono tracking-tight">
            WHAT I BUILD
          </h2>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Hover over any domain to inspect linked project evidence from my repositories.
          </p>
        </div>

        {/* Interactive Expertise List Rows */}
        <div className="space-y-3 font-mono">
          {areas.map((area, idx) => {
            const Icon = area.icon;
            const isHovered = hoveredIdx === idx;

            return (
              <motion.div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`surface-card rounded-2xl p-5 border transition-all cursor-pointer ${
                  isHovered ? 'border-cyan-400/50 bg-slate-900/90 shadow-xl' : 'border-slate-800/80 bg-slate-950/60'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  
                  {/* Left Title & Domain */}
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-bold text-cyan-400">0{idx + 1}</span>
                    <Icon className={`w-5 h-5 transition-colors ${isHovered ? 'text-cyan-400' : 'text-slate-400'}`} />
                    <h3 className={`text-base sm:text-lg tracking-wide uppercase transition-all ${
                      isHovered ? 'font-black text-white scale-[1.01]' : 'font-semibold text-slate-200'
                    }`}>
                      {area.title}
                    </h3>
                  </div>

                  {/* Right Linked Evidence Projects */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-[10px] text-slate-400 uppercase hidden sm:inline">Linked Evidence:</span>
                    {area.projects.map((p, pIdx) => (
                      <span
                        key={pIdx}
                        className={`px-2.5 py-1 rounded text-[11px] transition-all border ${
                          isHovered
                            ? 'bg-cyan-950 text-cyan-300 border-cyan-500/40 font-bold'
                            : 'bg-slate-900 text-slate-300 border-slate-800'
                        }`}
                      >
                        {p}
                      </span>
                    ))}
                  </div>

                </div>

                {/* Expanded Description on Hover */}
                {isHovered && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="text-xs text-slate-300 font-sans leading-relaxed pt-3 border-t border-slate-800/80 mt-3"
                  >
                    {area.desc}
                  </motion.p>
                )}

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
