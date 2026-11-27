import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  Cpu,
  Database,
  Code2,
  Server,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Layers,
  ExternalLink,
} from 'lucide-react';
import { SKILL_CLUSTERS, SkillClusterData, TechnologyNode, CENTRAL_CORE } from '../../data/skillsNetwork';

interface SkillDetailPanelProps {
  selectedCluster: SkillClusterData | null;
  hoveredTech: TechnologyNode | null;
  onSelectCluster: (cluster: SkillClusterData | null) => void;
  onSelectProject?: (projectId: string) => void;
  viewMode: '3d' | '2d';
  onToggleViewMode: () => void;
}

const clusterIcons: Record<string, React.ElementType> = {
  'ai-ml': Cpu,
  'data-science': Database,
  optimization: Brain,
  'full-stack': Code2,
  infrastructure: Server,
};

export const SkillDetailPanel: React.FC<SkillDetailPanelProps> = ({
  selectedCluster,
  hoveredTech,
  onSelectCluster,
  onSelectProject,
  viewMode,
  onToggleViewMode,
}) => {
  const currentCluster = selectedCluster || SKILL_CLUSTERS[0];
  const Icon = clusterIcons[currentCluster.id] || Sparkles;

  return (
    <div className="w-full lg:max-w-md xl:max-w-lg flex flex-col gap-4 font-mono">
      {/* Cluster Fast-Switcher Tabs (Accessible for Keyboard & Touch) */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-900/80 border border-slate-800 backdrop-blur-md">
        {SKILL_CLUSTERS.map((c) => {
          const isSelected = selectedCluster?.id === c.id;
          return (
            <button
              key={c.id}
              onClick={() => onSelectCluster(c)}
              className={`px-2.5 py-1.5 rounded-lg text-[10px] sm:text-[11px] font-bold tracking-wider uppercase transition-all flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-slate-800 text-white shadow-sm border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
              }`}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: c.accentHex }}
              />
              <span>{c.shortTitle}</span>
            </button>
          );
        })}

        {/* Reset View Button */}
        <button
          onClick={() => onSelectCluster(null)}
          title="Reset View to Core"
          className="ml-auto px-2 py-1.5 rounded-lg text-[10px] text-slate-400 hover:text-cyan-400 hover:bg-slate-800/40 transition-colors flex items-center gap-1"
        >
          <RotateCcw className="w-3 h-3" />
          <span className="hidden sm:inline">RESET</span>
        </button>
      </div>

      {/* Main Glassmorphic Detail Card */}
      <div className="surface-card rounded-2xl p-6 border border-slate-800/90 bg-slate-900/90 backdrop-blur-xl shadow-2xl relative overflow-hidden flex flex-col justify-between">
        
        {/* Subtle Ambient Glow corresponding to cluster color */}
        <div
          className="absolute -top-16 -right-16 w-44 h-44 rounded-full blur-[70px] opacity-25 pointer-events-none transition-colors duration-500"
          style={{ backgroundColor: currentCluster.accentHex }}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentCluster.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="space-y-4 relative z-10"
          >
            {/* Header: Category Tag & Icon */}
            <div className="flex items-center justify-between gap-3">
              <span
                className="px-2.5 py-0.5 rounded text-[10px] font-bold tracking-widest uppercase border"
                style={{
                  color: currentCluster.accentHex,
                  borderColor: `${currentCluster.accentHex}40`,
                  backgroundColor: `${currentCluster.accentHex}10`,
                }}
              >
                // {currentCluster.categoryTag}
              </span>
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center border border-slate-800 bg-slate-950"
                style={{ color: currentCluster.accentHex }}
              >
                <Icon className="w-4 h-4" />
              </div>
            </div>

            {/* Title & Description */}
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                {currentCluster.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 font-sans mt-1.5 leading-relaxed font-normal">
                {currentCluster.description}
              </p>
            </div>

            {/* Technologies Grid */}
            <div className="space-y-2 pt-1">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                VERIFIED TECH MATRIX & SYSTEMS:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentCluster.technologies.map((tech, i) => {
                  const isHovered = hoveredTech?.name === tech.name;
                  return (
                    <div
                      key={i}
                      className={`p-2.5 rounded-xl border text-xs transition-all ${
                        isHovered
                          ? 'border-cyan-400/80 bg-slate-800 shadow-md scale-[1.02]'
                          : 'border-slate-800/80 bg-slate-950/60 hover:border-slate-700'
                      }`}
                    >
                      <div className="font-bold text-slate-100 flex items-center gap-1.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: currentCluster.accentHex }}
                        />
                        {tech.name}
                      </div>
                      <p className="text-[11px] text-slate-400 font-sans mt-1 line-clamp-2 leading-tight">
                        {tech.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Related Verified Project Trigger Block */}
            <div className="pt-2 border-t border-slate-800/80">
              <div className="flex items-center justify-between text-[10px] text-slate-400 uppercase tracking-wider mb-2">
                <span>DEPLOYED APPLICATION EVIDENCE:</span>
                <span className="text-emerald-400 font-bold">VERIFIED PRODUCTION CODE</span>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-800 bg-slate-950/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 group">
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {currentCluster.relatedProjectTitle}
                  </div>
                  <div className="text-[11px] text-slate-400 font-sans line-clamp-1">
                    {currentCluster.evidenceSummary}
                  </div>
                </div>

                {onSelectProject && (
                  <button
                    onClick={() => onSelectProject(currentCluster.relatedProjectId)}
                    className="shrink-0 px-3 py-1.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-[11px] transition-all flex items-center gap-1.5 self-start sm:self-auto cursor-pointer shadow-md"
                  >
                    <span>VIEW MODAL</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Bottom Mode Switcher */}
        <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-300">INTERACTIVE NEURAL VIEW</span>
          </span>

          <button
            onClick={onToggleViewMode}
            className="text-cyan-400 hover:text-cyan-300 hover:underline flex items-center gap-1 cursor-pointer font-bold"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>SWITCH TO {viewMode === '3d' ? '2D MATRIX' : '3D NEURAL'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

