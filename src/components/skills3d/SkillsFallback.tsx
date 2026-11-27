import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Cpu, Database, Code2, Server, ArrowUpRight } from 'lucide-react';
import { SKILL_CLUSTERS, SkillClusterData } from '../../data/skillsNetwork';

interface SkillsFallbackProps {
  selectedCluster: SkillClusterData | null;
  onSelectCluster: (cluster: SkillClusterData | null) => void;
  onSelectProject?: (projectId: string) => void;
}

const clusterIcons: Record<string, React.ElementType> = {
  'ai-ml': Cpu,
  'data-science': Database,
  optimization: Brain,
  'full-stack': Code2,
  infrastructure: Server,
};

export const SkillsFallback: React.FC<SkillsFallbackProps> = ({
  selectedCluster,
  onSelectCluster,
  onSelectProject,
}) => {
  return (
    <div className="w-full py-6 font-mono">
      {/* 2D Neural Matrix Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILL_CLUSTERS.map((cluster) => {
          const Icon = clusterIcons[cluster.id] || Brain;
          const isSelected = selectedCluster?.id === cluster.id;

          return (
            <motion.div
              key={cluster.id}
              whileHover={{ scale: 1.015 }}
              onClick={() => onSelectCluster(cluster)}
              className={`surface-card rounded-2xl p-5 border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? 'border-cyan-400 bg-slate-900/95 shadow-xl'
                  : 'border-slate-800/80 bg-slate-950/70 hover:border-slate-700'
              }`}
            >
              {/* Subtle Ambient Radial Glow */}
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] opacity-15 pointer-events-none"
                style={{ backgroundColor: cluster.accentHex }}
              />

              <div className="space-y-3 relative z-10">
                {/* Header with Category Tag */}
                <div className="flex items-center justify-between">
                  <span
                    className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded border"
                    style={{
                      color: cluster.accentHex,
                      borderColor: `${cluster.accentHex}40`,
                      backgroundColor: `${cluster.accentHex}10`,
                    }}
                  >
                    // {cluster.shortTitle}
                  </span>
                  <Icon className="w-4 h-4" style={{ color: cluster.accentHex }} />
                </div>

                {/* Title & Description */}
                <div>
                  <h4 className="text-base font-bold text-white uppercase tracking-tight">
                    {cluster.title}
                  </h4>
                  <p className="text-xs text-slate-400 font-sans mt-1 line-clamp-2 leading-relaxed">
                    {cluster.description}
                  </p>
                </div>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {cluster.technologies.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800 text-[10px] font-mono"
                    >
                      {t.name}
                    </span>
                  ))}
                </div>
              </div>

              {/* Linked Evidence Project */}
              <div className="mt-4 pt-3 border-t border-slate-900 flex items-center justify-between text-xs relative z-10">
                <span className="text-[10px] text-slate-400 font-sans truncate mr-2">
                  {cluster.relatedProjectTitle}
                </span>

                {onSelectProject && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(cluster.relatedProjectId);
                    }}
                    className="text-[11px] font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 shrink-0 cursor-pointer"
                  >
                    <span>VIEW MODAL</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

