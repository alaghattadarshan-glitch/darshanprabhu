import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const TechStackSection: React.FC = () => {
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);

  const capabilities = [
    {
      title: 'DATA SCIENCE & ANALYTICS',
      skills: [
        'Data Analysis & Profiling',
        'Predictive Modeling',
        'Group-Median Imputation',
        'Pandas & NumPy',
        'SQL & Data Pipelines',
        'Plotly & Streamlit Dashboards'
      ]
    },
    {
      title: 'ARTIFICIAL INTELLIGENCE & ML',
      skills: [
        'PuLP MILP Optimization Solvers',
        'XGBoost Quantile Regression',
        'Scikit-Learn Regressors',
        'Constraint Programming',
        'Rule-Based NLP Triage Engine',
        'Equivalence Graph Auto-Substitution'
      ]
    },
    {
      title: 'FULL-STACK ENGINEERING',
      skills: [
        'React & TypeScript',
        'FastAPI & Python 3.12',
        'Node.js & Express',
        'Web Workers Multithreading',
        'Socket.IO Real-Time Alerting',
        'RESTful API Architecture'
      ]
    },
    {
      title: 'GENERATIVE & AGENTIC AI',
      skills: [
        'Autonomous Multi-Agent Workflows',
        'Advanced Prompt Structuring',
        'LLM Application Architecture',
        'Context Optimization'
      ]
    },
    {
      title: 'DATABASES & INFRASTRUCTURE',
      skills: [
        'PostgreSQL',
        'SQLite Schema Design',
        'MongoDB Atlas',
        'Quantile Seat Matrix Risk Engine'
      ]
    },
    {
      title: 'TOOLS & DEVELOPMENT',
      skills: [
        'Git & GitHub Workflow',
        'Vite Development Tooling',
        'Postman API Testing',
        'Verified CS Engineering Coursework'
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-slate-950/90 border-t border-slate-900 relative font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-xs text-cyan-400 font-bold tracking-widest uppercase">// SKILLS</span>
          <div className="h-px bg-slate-800 flex-1" />
        </div>

        <div className="mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white uppercase tracking-tight">
            TECHNICAL CAPABILITIES
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-mono mt-2 max-w-2xl">
            Technologies and capabilities I use to build practical AI, data-driven, and full-stack software applications.
          </p>
        </div>

        {/* Editorial Capability Columns Grid (3 Columns on Desktop, Stacked on Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
          {capabilities.map((group, idx) => {
            const isHovered = hoveredCol === idx;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onMouseEnter={() => setHoveredCol(idx)}
                onMouseLeave={() => setHoveredCol(null)}
                className="space-y-4 border-l border-slate-900 pl-6 transition-colors relative"
              >
                {/* Accent Line on Hover */}
                <div
                  className={`absolute top-0 left-0 bottom-0 w-[2px] transition-colors ${
                    isHovered ? 'bg-cyan-400' : 'bg-transparent'
                  }`}
                />

                {/* Capability Group Title */}
                <h3 className={`text-base sm:text-lg font-bold tracking-wide uppercase transition-colors ${
                  isHovered ? 'text-white' : 'text-slate-200'
                }`}>
                  {group.title}
                </h3>

                {/* Clean Bulleted Skill List */}
                <ul className="space-y-2 text-xs">
                  {group.skills.map((skill, sIdx) => (
                    <li
                      key={sIdx}
                      className={`flex items-center gap-2 transition-colors ${
                        isHovered ? 'text-slate-100 font-medium' : 'text-slate-400'
                      }`}
                    >
                      <span className={`text-[10px] ${isHovered ? 'text-cyan-400' : 'text-slate-600'}`}>•</span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
