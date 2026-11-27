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
      title: 'REAL-TIME CRISIS TRIAGE RADAR',
      status: 'SOCKET.IO DISPATCH ENGINE',
      label1: 'Distress Alert',
      label2: 'Rule NLP Triage',
      label3: 'Dispatch Route',
      detail1: 'Sub-Second Broadcast',
      detail2: 'Urgency Categorization',
      detail3: 'SQLite Audit Storage'
    },
    {
      title: 'UNIVERSAL SIZING ENGINE',
      status: 'MULTI-BRAND FIT INTELLIGENCE',
      label1: 'Silhouette Mesh',
      label2: 'Brand Spec Matrix',
      label3: 'Data Provenance',
      detail1: 'MediaPipe Vision AI',
      detail2: '8+ Global Brands Calibrated',
      detail3: 'Zero-Guesswork Recommendation'
    }
  ];

  return (
    <section id="projects" className="scroll-mt-20 bg-[#FAF8F5] border-t border-[#E8E3D9] font-mono relative">
      
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-6">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs text-[#967046] font-semibold tracking-widest uppercase">// WORK</span>
          <div className="h-px bg-[#E8E3D9] flex-1" />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#141413] uppercase tracking-tight">
              FEATURED ENGINEERING PROJECTS
            </h2>
            <p className="text-xs text-[#66615A] mt-1 font-mono">
              Scroll down to inspect each project scene cleanly.
            </p>
          </div>
          <span className="text-xs text-[#967046] font-semibold">
            SCROLL DOWN ↓
          </span>
        </div>
      </div>

      {/* COMPACT VERTICAL CINEMATIC PROJECT SCENES */}
      <div className="space-y-4 pb-8">
        {PROJECTS.map((project, idx) => {
          const config = visualConfigs[idx] || visualConfigs[0];

          return (
            <div
              key={project.id}
              className="py-8 flex items-center border-b border-[#E8E3D9]/70 relative overflow-hidden"
            >
              {/* Subtle Atmospheric Spotlight */}
              <div
                className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] blur-[160px] rounded-full pointer-events-none bg-[radial-gradient(circle,rgba(197,160,89,0.12)_0%,transparent_70%)]"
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
                      <span className="px-3 py-1 rounded-full bg-[#F3EFE9] text-[#141413] border border-[#E8E3D9] font-semibold text-[11px] tracking-wider">
                        0{project.number} / 0{PROJECTS.length} &bull; {project.category}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#141413] uppercase tracking-tight font-mono leading-none">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#967046] font-mono font-medium">
                        {project.subtitle}
                      </p>
                      <p className="text-xs sm:text-sm text-[#48443F] font-sans leading-relaxed max-w-xl font-normal">
                        {project.description}
                      </p>
                    </div>

                    {/* Verified Tech Stack Tags */}
                    <div className="flex flex-wrap gap-2 text-xs">
                      {Object.values(project.technologies).flat().slice(0, 5).map(t => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-md bg-[#F3EFE9] text-[#141413] border border-[#E8E3D9] font-medium text-[11px]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <button
                        onClick={() => onSelectProject(project)}
                        className="px-6 py-3 rounded-full bg-[#141413] hover:bg-[#2C2926] text-[#FAF8F5] font-bold flex items-center gap-2 transition-all shadow-md uppercase text-xs cursor-pointer active:scale-95"
                      >
                        <span>VIEW PROJECT DETAILS</span>
                        <ArrowRight className="w-4 h-4 text-[#C5A059]" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full bg-white hover:bg-[#F3EFE9] text-[#141413] border border-[#E8E3D9] hover:border-[#967046] transition-colors shadow-sm"
                        title="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>

                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 rounded-full bg-white hover:bg-[#F3EFE9] text-[#141413] border border-[#E8E3D9] hover:border-[#967046] transition-colors shadow-sm"
                          title="Live Demo"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* RIGHT COLUMN: Abstract Technical Diagram */}
                  <div className="lg:w-5/12 w-full h-[280px] sm:h-[300px] rounded-3xl bg-[#141413] border border-[#2C2926] p-5 flex flex-col justify-between relative overflow-hidden shadow-2xl">
                    <div className="flex justify-between items-center text-[10px] text-[#A69E93] font-semibold border-b border-[#2C2926] pb-2.5">
                      <span className="tracking-wider text-[#C5A059]">{config.title}</span>
                      <span className="text-[#FAF8F5] font-mono">{config.status}</span>
                    </div>

                    <div className="my-auto space-y-2.5 text-xs">
                      <div className="p-2.5 rounded-xl bg-[#1C1A18] border border-[#2C2926] flex justify-between items-center">
                        <span className="text-[#A69E93] font-mono">{config.label1}</span>
                        <span className="text-[#FAF8F5] font-semibold font-mono">{config.detail1}</span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-[#1C1A18] border border-[#2C2926] flex justify-between items-center">
                        <span className="text-[#A69E93] font-mono">{config.label2}</span>
                        <span className="text-[#FAF8F5] font-semibold font-mono">{config.detail2}</span>
                      </div>

                      <div className="p-2.5 rounded-xl bg-[#1C1A18] border border-[#2C2926] flex justify-between items-center">
                        <span className="text-[#A69E93] font-mono">{config.label3}</span>
                        <span className="text-[#FAF8F5] font-semibold font-mono">{config.detail3}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-[#716D64] pt-2.5 border-t border-[#2C2926]">
                      <span>VERIFIED REPOSITORY DATA</span>
                      <span className="text-[#C5A059] flex items-center gap-1.5 font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] inline-block" />
                        SYSTEM MATRIX OK
                      </span>
                    </div>
                  </div>

                </motion.div>
              </div>
            </div>
          );
        })}
      </div>

      {/* EXPLORE MORE GITHUB PROJECTS CTA BUTTON */}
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
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#141413] hover:bg-[#2C2926] text-[#FAF8F5] border border-[#141413] hover:border-[#967046] font-mono font-semibold text-xs transition-all shadow-md group uppercase tracking-wider"
          >
            <Github className="w-4 h-4 text-[#C5A059] group-hover:text-white" />
            <span>EXPLORE MORE GITHUB PROJECTS</span>
            <ArrowUpRight className="w-4 h-4 text-[#C5A059] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>
      </div>

    </section>
  );
};
