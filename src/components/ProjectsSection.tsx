import React from 'react';
import { motion } from 'framer-motion';
import { PROJECTS, Project } from '../data/projects';
import { Github, ExternalLink, ArrowRight, ArrowUpRight } from 'lucide-react';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const visualConfigs = [
    {
      theme: 'cyan',
      title: 'PULP MILP SOLVER MATRIX',
      status: 'GRAM-LEVEL OPTIMIZATION',
      label1: 'Portion Solver',
      label2: 'Equivalence Graph',
      label3: 'Darkstore Prep',
      detail1: 'Exact Gram Portions',
      detail2: 'Auto Stock Substitution',
      detail3: '<12 Min Delivery Target'
    },
    {
      theme: 'blue',
      title: 'QUANTILE REGRESSION MODEL',
      status: 'XGBoost PERCENTILE FORECASTING',
      label1: 'P10 Cutoff',
      label2: 'P50 Median',
      label3: 'P90 Cutoff',
      detail1: 'High-Capacity Option',
      detail2: 'Volatile Seat Allocation',
      detail3: 'Seat Matrix Risk Flag'
    },
    {
      theme: 'purple',
      title: 'PARALLEL WORKER ENGINE',
      status: 'WEB WORKERS MULTITHREADING',
      label1: 'Main Thread',
      label2: 'Worker 01',
      label3: 'Worker 02',
      detail1: 'Zero UI Latency',
      detail2: 'Off-Main-Thread Sorting',
      detail3: 'Socket.IO Sync'
    },
    {
      theme: 'emerald',
      title: 'GROUP-MEDIAN IMPUTATION MATRIX',
      status: 'PHYSICAL METEOROLOGICAL RULES',
      label1: 'Raw Data Ingestion',
      label2: 'Group Imputation',
      label3: 'Visualization',
      detail1: 'Condition-Aware Rules',
      detail2: 'Preserved Correlations',
      detail3: 'Plotly Dashboard'
    },
    {
      theme: 'amber',
      title: 'REAL-TIME CRISIS TRIAGE RADAR',
      status: 'SOCKET.IO DISPATCH ENGINE',
      label1: 'Distress Alert',
      label2: 'Rule NLP Triage',
      label3: 'Dispatch Route',
      detail1: 'Sub-Second Broadcast',
      detail2: 'Urgency Categorization',
      detail3: 'SQLite Audit Storage'
    }
  ];

  return (
    <section id="projects" className="bg-slate-950 border-t border-slate-900 font-mono relative">
      
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs text-cyan-400 font-bold tracking-widest uppercase">// WORK</span>
          <div className="h-px bg-slate-800 flex-1" />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight">
              FEATURED ENGINEERING PROJECTS
            </h2>
            <p className="text-xs text-slate-400 mt-1 font-mono">
              Scroll down to inspect each project scene cleanly.
            </p>
          </div>
          <span className="text-xs text-slate-500 font-bold">
            SCROLL DOWN ↓
          </span>
        </div>
      </div>

      {/* COMPACT VERTICAL CINEMATIC PROJECT SCENES */}
      <div className="space-y-4 pb-8">
        {PROJECTS.map((project, idx) => {
          const config = visualConfigs[idx];

          return (
            <div
              key={project.id}
              className="py-8 flex items-center border-b border-slate-900/80 relative overflow-hidden"
            >
              {/* Subtle Spotlight Background */}
              <div
                className={`absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] blur-[150px] rounded-full pointer-events-none ${
                  idx === 0
                    ? 'bg-cyan-500/8'
                    : idx === 1
                    ? 'bg-blue-500/8'
                    : idx === 2
                    ? 'bg-purple-500/8'
                    : idx === 3
                    ? 'bg-emerald-500/8'
                    : 'bg-amber-500/8'
                }`}
              />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col lg:flex-row items-center justify-between gap-8"
                >
                  
                  {/* LEFT COLUMN: Project Information & Actions */}
                  <div className="lg:w-7/12 space-y-4 text-left">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="px-3 py-1 rounded bg-slate-900 text-cyan-400 border border-slate-800 font-bold">
                        0{project.number} / 05 • {project.category}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight font-mono leading-none">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-cyan-400 font-mono font-semibold">
                        {project.subtitle}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed max-w-xl">
                        {project.description}
                      </p>
                    </div>

                    {/* Verified Tech Stack Tags */}
                    <div className="flex flex-wrap gap-2 text-xs">
                      {Object.values(project.technologies).flat().slice(0, 4).map(t => (
                        <span
                          key={t}
                          className="px-3 py-1 rounded bg-slate-900 text-slate-200 border border-slate-800 font-bold text-[11px]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <button
                        onClick={() => onSelectProject(project)}
                        className="px-6 py-3 rounded-full bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold flex items-center gap-2 transition-all shadow-xl uppercase text-xs"
                      >
                        <span>VIEW PROJECT DETAILS & SOLVER</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors"
                        title="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 rounded-full bg-emerald-950 hover:bg-emerald-900 text-emerald-400 border border-emerald-800 transition-colors"
                          title="Live Demo"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* RIGHT COLUMN: Abstract Technical Diagram */}
                  <div className="lg:w-5/12 w-full h-[280px] sm:h-[300px] rounded-3xl bg-slate-900/80 border border-slate-800 p-5 flex flex-col justify-between relative overflow-hidden shadow-2xl">
                    <div className="flex justify-between items-center text-[10px] text-cyan-400 font-bold border-b border-slate-800 pb-2">
                      <span>{config.title}</span>
                      <span className="text-emerald-400">{config.status}</span>
                    </div>

                    <div className="my-auto space-y-3 text-xs">
                      <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                        <span className="text-slate-400">{config.label1}</span>
                        <span className="text-white font-bold">{config.detail1}</span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                        <span className="text-slate-400">{config.label2}</span>
                        <span className="text-cyan-400 font-bold">{config.detail2}</span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center">
                        <span className="text-slate-400">{config.label3}</span>
                        <span className="text-emerald-400 font-bold">{config.detail3}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-slate-500 pt-2 border-t border-slate-800">
                      <span>VERIFIED REPOSITORY DATA</span>
                      <span>SYSTEM MATRIX OK</span>
                    </div>
                  </div>

                </motion.div>
              </div>
            </div>
          );
        })}
      </div>

      {/* EXPLORE MORE GITHUB PROJECTS CTA BUTTON IMMEDIATELY AFTER PROJECT 05 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-block"
        >
          <a
            href="https://github.com/alaghattadarshan-glitch?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-100 hover:text-white border border-slate-700/80 font-mono font-bold text-xs transition-all shadow-xl group uppercase tracking-wider"
          >
            <Github className="w-4 h-4 text-cyan-400" />
            <span>EXPLORE MORE GITHUB PROJECTS</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>
      </div>

    </section>
  );
};
