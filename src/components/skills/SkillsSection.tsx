import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ExternalLink, Cpu, Database, Binary, Layout, Server } from 'lucide-react';
import { SKILL_CLUSTERS } from '../../data/skillsNetwork';
import { AuroraBackground } from '../background/AuroraBackground';
import { TechStackSection } from '../TechStackSection';

interface SkillsSectionProps {
  onSelectProject?: (projectId: string) => void;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ onSelectProject }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const getClusterIcon = (id: string) => {
    switch (id) {
      case 'ai-ml':
        return <Cpu className="w-5 h-5 text-sky-400" />;
      case 'data-science':
        return <Database className="w-5 h-5 text-indigo-400" />;
      case 'optimization':
        return <Binary className="w-5 h-5 text-emerald-400" />;
      case 'full-stack':
        return <Layout className="w-5 h-5 text-zinc-300" />;
      case 'infrastructure':
        return <Server className="w-5 h-5 text-amber-400" />;
      default:
        return <Cpu className="w-5 h-5 text-zinc-300" />;
    }
  };

  return (
    <section
      id="skills"
      className="scroll-mt-20 pt-16 pb-20 md:pt-20 md:pb-24 bg-[#FAF8F5] border-t border-[#E8E3D9] relative font-mono overflow-hidden"
    >
      {/* Atmospheric Aurora Field */}
      <AuroraBackground intensity="section" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ========================================================
            SECTION HEADER
           ======================================================== */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-xs text-[#967046] font-semibold tracking-widest uppercase">
            // SKILLS & ARCHITECTURE
          </span>
          <div className="h-px bg-[#E8E3D9] flex-1" />
        </div>

        <div className="space-y-3 mb-12 max-w-3xl">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#141413] uppercase tracking-tight">
            HOW I CONNECT THE PIECES.
          </h2>
          <p className="text-xs sm:text-sm text-[#66615A] font-sans leading-relaxed font-normal">
            Explore the core technical domains, algorithmic toolkits, and production frameworks behind the software systems I architect. Click any cluster card to expand its technical breakdown and linked project implementations.
          </p>
        </div>

        {/* ========================================================
            CLEAN CLUSTER CARDS GRID
           ======================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {SKILL_CLUSTERS.map((cluster) => {
            const isExpanded = expandedId === cluster.id;

            return (
              <motion.div
                key={cluster.id}
                layout
                tabIndex={0}
                role="button"
                aria-expanded={isExpanded}
                onClick={() => toggleExpand(cluster.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleExpand(cluster.id);
                  }
                }}
                className={`surface-card rounded-2xl p-6 border transition-all duration-300 cursor-pointer flex flex-col justify-between focus:outline-none focus:ring-1 focus:ring-[#967046] ${
                  isExpanded
                    ? 'border-[#967046] bg-white shadow-xl'
                    : 'border-[#E8E3D9] hover:border-[#C5A059] bg-white shadow-sm hover:shadow-md'
                }`}
              >
                <div>
                  {/* Card Header: Icon & Category Tag */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-[#E8E3D9] flex items-center justify-center shrink-0">
                      {getClusterIcon(cluster.id)}
                    </div>

                    <span className="text-[10px] sm:text-[11px] font-mono font-medium tracking-wider text-[#967046] px-2.5 py-1 rounded-md bg-[#FAF8F5] border border-[#E8E3D9] truncate">
                      {cluster.categoryTag}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#141413] tracking-wide uppercase mb-2">
                    {cluster.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#66615A] font-sans leading-relaxed mb-5 font-normal">
                    {cluster.description}
                  </p>

                  {/* Technology Badges Chips */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {cluster.technologies.map((tech) => (
                      <span
                        key={tech.name}
                        className="px-2.5 py-1 rounded-md bg-[#F3EFE9] text-[#141413] border border-[#E8E3D9] font-mono text-[11px] font-medium"
                      >
                        {tech.name}
                      </span>
                    ))}
                  </div>

                  {/* Expandable Technical Matrix & Linked Project Evidence */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden pt-4 border-t border-[#E8E3D9] space-y-4"
                      >
                        {/* Deep breakdown of each technology */}
                        <div className="space-y-3 font-sans">
                          {cluster.technologies.map((tech) => (
                            <div
                              key={tech.name}
                              className="p-3 rounded-xl bg-[#FAF8F5] border border-[#E8E3D9] text-xs"
                            >
                              <span className="font-mono font-bold text-[#141413] block mb-1">
                                {tech.name}
                              </span>
                              <span className="text-[#66615A] leading-relaxed block font-normal">
                                {tech.description}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Associated Verified Project Architecture Link */}
                        {cluster.relatedProjectId && (
                          <div className="pt-2">
                            <div className="text-[11px] text-[#716D64] font-mono mb-2 tracking-wider">
                              VERIFIED PROJECT EVIDENCE:
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (onSelectProject) {
                                  onSelectProject(cluster.relatedProjectId);
                                }
                              }}
                              className="w-full py-2.5 px-3.5 rounded-xl bg-[#141413] hover:bg-[#2C2926] border border-[#141413] text-[#FAF8F5] font-mono text-xs font-semibold transition-all flex items-center justify-between group cursor-pointer shadow-sm"
                            >
                              <span className="truncate">{cluster.relatedProjectTitle}</span>
                              <ExternalLink className="w-3.5 h-3.5 shrink-0 ml-2 text-[#C5A059] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                            </button>
                            <p className="text-[11px] text-[#716D64] font-sans mt-2 italic font-normal">
                              "{cluster.evidenceSummary}"
                            </p>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Footer Toggle Cue */}
                <div className="pt-4 flex items-center justify-between text-[11px] font-mono text-[#716D64] border-t border-[#E8E3D9] mt-4">
                  <span className="hover:text-[#141413] transition-colors font-medium">
                    {isExpanded ? 'CLICK TO COLLAPSE' : 'CLICK TO EXPAND DETAILS'}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#716D64] transition-transform duration-300 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* UNIFIED TECHNICAL CAPABILITIES & TOOLKIT */}
        <TechStackSection />

      </div>
    </section>
  );
};
