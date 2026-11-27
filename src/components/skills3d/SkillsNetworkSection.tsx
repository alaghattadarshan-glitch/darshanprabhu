import React, { useState, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Network, Layers, RotateCcw } from 'lucide-react';
import { SKILL_CLUSTERS, SkillClusterData, TechnologyNode } from '../../data/skillsNetwork';
import { SkillDetailPanel } from './SkillDetailPanel';
import { SkillsFallback } from './SkillsFallback';

const SkillsCanvas = lazy(() =>
  import('./SkillsCanvas').then((m) => ({ default: m.SkillsCanvas }))
);

interface SkillsNetworkSectionProps {
  onSelectProject?: (projectId: string) => void;
}

export const SkillsNetworkSection: React.FC<SkillsNetworkSectionProps> = ({
  onSelectProject,
}) => {
  const [selectedCluster, setSelectedCluster] = useState<SkillClusterData | null>(
    SKILL_CLUSTERS[0]
  );
  const [hoveredTech, setHoveredTech] = useState<TechnologyNode | null>(null);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');

  return (
    <section
      id="skills"
      className="py-24 bg-slate-950 border-t border-slate-900 relative font-mono overflow-hidden"
    >
      {/* Dual Anchor Target for backward compatibility with Navbar #expertise & #skills */}
      <div id="expertise" className="absolute -top-24 left-0 pointer-events-none" />

      {/* Atmospheric Radial Glows */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-cyan-500/5 blur-[170px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-emerald-500/5 blur-[170px] rounded-full pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ========================================================
            SECTION HEADER
           ======================================================== */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-xs text-cyan-400 font-bold tracking-widest uppercase">
            // SYSTEM ARCHITECTURE
          </span>
          <div className="h-px bg-slate-800 flex-1" />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight">
              HOW I CONNECT THE PIECES.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed font-normal">
              Explore the technologies, systems, and engineering disciplines behind the projects I build. Drag to rotate the 3D ecosystem, select any cluster to inspect its technical matrix, and open linked project architectures.
            </p>
          </div>

          {/* View Mode Switcher Pill */}
          <div className="flex items-center gap-2 self-start lg:self-auto">
            <div className="flex items-center p-1 rounded-xl bg-slate-900 border border-slate-800 text-xs shadow-md">
              <button
                onClick={() => setViewMode('3d')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === '3d'
                    ? 'bg-cyan-400 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Network className="w-3.5 h-3.5" />
                <span>3D NEURAL</span>
              </button>

              <button
                onClick={() => setViewMode('2d')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  viewMode === '2d'
                    ? 'bg-cyan-400 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>2D MATRIX</span>
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================
            MAIN DISPLAY: 3D INTERACTIVE CANVAS & FLOATING DETAIL PANEL
           ======================================================== */}
        {viewMode === '3d' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* 3D Visualizer Viewport (Takes 7 cols on desktop) */}
            <div className="lg:col-span-7 h-[420px] sm:h-[520px] lg:h-[620px] rounded-3xl border border-slate-800/80 bg-slate-950/60 relative overflow-hidden backdrop-blur-xs shadow-2xl flex items-center justify-center">
              
              {/* Telemetry Header inside 3D Viewport */}
              <div className="absolute top-4 left-5 z-20 flex items-center gap-2 text-[10px] text-slate-400 pointer-events-none">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>NEURAL CLUSTERS: 05 // SYSTEM ACTIVE</span>
              </div>

              <div className="absolute top-4 right-5 z-20 hidden sm:flex items-center gap-1.5 text-[10px] text-slate-500 pointer-events-none">
                <span>DRAG TO ROTATE // HOVER TO INSPECT</span>
              </div>

              {/* 3D Canvas */}
              <Suspense
                fallback={
                  <SkillsFallback
                    selectedCluster={selectedCluster}
                    onSelectCluster={setSelectedCluster}
                    onSelectProject={onSelectProject}
                  />
                }
              >
                <SkillsCanvas
                  selectedCluster={selectedCluster}
                  onSelectCluster={setSelectedCluster}
                  activeTech={hoveredTech}
                  onHoverTech={setHoveredTech}
                  onSelectProject={onSelectProject}
                />
              </Suspense>

              {/* Reset Control in Viewport Bottom Left */}
              <button
                onClick={() => setSelectedCluster(null)}
                className="absolute bottom-4 left-5 z-20 px-2.5 py-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-[10px] text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-1.5 cursor-pointer backdrop-blur-md"
              >
                <RotateCcw className="w-3 h-3" />
                <span>RESET ROTATION</span>
              </button>
            </div>

            {/* Information Detail Panel (Takes 5 cols on desktop) */}
            <div className="lg:col-span-5 flex justify-center w-full">
              <SkillDetailPanel
                selectedCluster={selectedCluster}
                hoveredTech={hoveredTech}
                onSelectCluster={setSelectedCluster}
                onSelectProject={onSelectProject}
                viewMode={viewMode}
                onToggleViewMode={() => setViewMode('2d')}
              />
            </div>

          </div>
        ) : (
          /* Accessible 2D Matrix Fallback View */
          <SkillsFallback
            selectedCluster={selectedCluster}
            onSelectCluster={setSelectedCluster}
            onSelectProject={onSelectProject}
          />
        )}

      </div>
    </section>
  );
};

