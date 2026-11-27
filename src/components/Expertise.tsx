import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Cpu, Database, Sparkles, Code2, Activity, ExternalLink, ChevronDown } from 'lucide-react';
import { AuroraBackground } from './background/AuroraBackground';

interface ExpertiseProps {
  onSelectProject?: (projectId: string) => void;
}

export const Expertise: React.FC<ExpertiseProps> = ({ onSelectProject }) => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const areas = [
    {
      id: 'diet-corner',
      title: 'ARTIFICIAL INTELLIGENCE & OPTIMIZATION',
      desc: 'Formulating exact mathematical optimization models, PuLP MILP solvers, and constrained inventory allocations for zero-kitchen-footprint quick-commerce meal portioning.',
      icon: Brain,
      projects: [{ name: 'AI Diet Corner Prototype', id: 'diet-corner' }]
    },
    {
      id: 'rankpilot-kcet',
      title: 'MACHINE LEARNING & REGRESSION',
      desc: 'Training multi-percentile XGBoost quantile regression models, engineering dynamic cutoffs to replace static error margins, and modeling seat matrix capacity risks.',
      icon: Cpu,
      projects: [{ name: 'RankPilot KCET', id: 'rankpilot-kcet' }]
    },
    {
      id: 'climate-condition-analysis',
      title: 'DATA SCIENCE & ANALYTICS',
      desc: 'Developing condition-aware group-median imputation algorithms preserving physical meteorological rules, statistical exploratory pipelines, and interactive Plotly/Streamlit dashboards.',
      icon: Database,
      projects: [{ name: 'Climate Condition Analysis', id: 'climate-condition-analysis' }]
    },
    {
      id: 'diet-corner',
      title: 'GENERATIVE & AGENTIC AI',
      desc: 'Architecting multi-agent task workflows, structured prompt engineering, and LLM context optimization for intelligent autonomous data extraction.',
      icon: Sparkles,
      projects: [{ name: 'AI Diet Corner Prototype', id: 'diet-corner' }]
    },
    {
      id: 'algoarena',
      title: 'FULL-STACK ENGINEERING & CONCURRENCY',
      desc: 'Building responsive React/TypeScript SPAs, Web Workers multithreading for zero-UI-lag algorithmic benchmarking, and asynchronous FastAPI/Node.js backends.',
      icon: Code2,
      projects: [
        { name: 'FITLY', id: 'fitly' },
        { name: 'AlgoArena', id: 'algoarena' },
        { name: 'RankPilot KCET', id: 'rankpilot-kcet' }
      ]
    },
    {
      id: 'emergency-crisis',
      title: 'REAL-TIME SYSTEMS & EVENT-DRIVEN ARCHITECTURE',
      desc: 'Designing sub-second bi-directional Socket.IO alert broadcasting pipelines, rule-based natural language crisis triage, and persistent lifecycle event monitoring.',
      icon: Activity,
      projects: [
        { name: 'Smart Emergency Response System', id: 'emergency-crisis' },
        { name: 'AlgoArena', id: 'algoarena' }
      ]
    }
  ];

  const handleToggle = (idx: number) => {
    setActiveIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="expertise"
      className="scroll-mt-20 py-20 lg:py-24 bg-[#F3EFE9] border-t border-[#E8E3D9] relative font-mono overflow-hidden"
    >
      {/* Aurora Atmospheric Background */}
      <AuroraBackground intensity="section" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-xs text-[#967046] font-semibold tracking-widest uppercase">// SYSTEM EXPERTISE</span>
          <div className="h-px bg-[#E8E3D9] flex-1" />
        </div>

        <div className="mb-10 max-w-3xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#141413] uppercase tracking-tight">
            WHAT I BUILD
          </h2>
          <p className="text-xs sm:text-sm text-[#66615A] font-sans mt-2 leading-relaxed font-normal">
            A comprehensive overview of my core engineering domains, problem-solving methodologies, and verified repository implementations. Click or hover any domain to inspect linked project evidence.
          </p>
        </div>

        {/* Interactive Expertise List Rows */}
        <div className="space-y-3 font-mono">
          {areas.map((area, idx) => {
            const Icon = area.icon;
            const isOpen = activeIdx === idx;

            return (
              <motion.div
                key={idx}
                tabIndex={0}
                role="button"
                aria-expanded={isOpen}
                onClick={() => handleToggle(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseLeave={() => setActiveIdx(null)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleToggle(idx);
                  }
                }}
                className={`surface-card rounded-2xl p-5 border transition-all cursor-pointer focus:outline-none focus:ring-1 focus:ring-[#967046] ${
                  isOpen
                    ? 'border-[#967046] bg-white shadow-xl'
                    : 'border-[#E8E3D9] bg-white hover:border-[#C5A059] shadow-sm hover:shadow-md'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  
                  {/* Left Title & Domain */}
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-bold text-[#967046] shrink-0">0{idx + 1}</span>
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                      isOpen ? 'bg-[#141413] border-[#141413] text-[#FAF8F5]' : 'bg-[#FAF8F5] border-[#E8E3D9] text-[#967046]'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className={`text-sm sm:text-base tracking-wide uppercase transition-all ${
                      isOpen ? 'font-bold text-[#141413]' : 'font-medium text-[#141413]'
                    }`}>
                      {area.title}
                    </h3>
                  </div>

                  {/* Right Linked Evidence Projects */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-[10px] text-[#716D64] uppercase hidden sm:inline tracking-wider">Linked Evidence:</span>
                    {area.projects.map((p, pIdx) => (
                      <button
                        key={pIdx}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onSelectProject) {
                            onSelectProject(p.id);
                          }
                        }}
                        className={`px-3 py-1.5 rounded-lg text-[11px] transition-all border flex items-center gap-1.5 cursor-pointer ${
                          isOpen
                            ? 'bg-[#141413] text-[#FAF8F5] border-[#141413] font-semibold hover:bg-[#2C2926]'
                            : 'bg-[#FAF8F5] text-[#141413] border-[#E8E3D9] hover:border-[#967046] hover:bg-white font-medium'
                        }`}
                      >
                        <span>{p.name}</span>
                        <ExternalLink className="w-3 h-3 shrink-0 opacity-70" />
                      </button>
                    ))}
                    <ChevronDown className={`w-4 h-4 text-[#716D64] transition-transform md:hidden ${isOpen ? 'rotate-180' : ''}`} />
                  </div>

                </div>

                {/* Expanded Description on Hover / Click */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="text-xs sm:text-sm text-[#48443F] font-sans leading-relaxed pt-3 border-t border-[#E8E3D9] mt-3 font-normal">
                        {area.desc}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
