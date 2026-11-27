import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const TechStackSection: React.FC = () => {
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);

  const capabilities = [
    {
      title: 'ARTIFICIAL INTELLIGENCE & ML',
      skills: [
        'XGBoost Quantile Regressors (P10, P50, P90)',
        'Scikit-Learn ML Pipelines & Estimators',
        'PuLP MILP Optimization Solvers',
        'Rule-Based Natural Language Triage',
        'Dynamic Cutoff Variance Modeling',
        'Equivalence Graph Auto-Substitution'
      ]
    },
    {
      title: 'DATA SCIENCE & ANALYTICS',
      skills: [
        'Python 3.12 Scientific Computing',
        'Pandas & NumPy Vectorized Operations',
        'Condition-Aware Group-Median Imputation',
        'Plotly Multidimensional Charts',
        'Streamlit Analytical Dashboards',
        'Matplotlib & Seaborn Statistical Plots'
      ]
    },
    {
      title: 'FULL-STACK & CONCURRENCY',
      skills: [
        'React & TypeScript SPAs',
        'FastAPI Asynchronous Microservices',
        'Node.js & Express Event Backends',
        'Web Workers Multithreaded Execution',
        'Socket.IO Real-Time WebSockets',
        'RESTful API Design & JWT Auth'
      ]
    },
    {
      title: 'CORE LANGUAGES',
      skills: [
        'Python (Data Science, Solvers & Async APIs)',
        'TypeScript / JavaScript (ES6+)',
        'Java (Object-Oriented Programming & DSA)',
        'C++ (Systems Programming & Algorithms)',
        'SQL (Complex Joins, Aggregations & Schema)',
        'HTML5 & Modern CSS3 / Tailwind'
      ]
    },
    {
      title: 'DATABASES & ORM',
      skills: [
        'PostgreSQL & Neon Serverless Database',
        'SQLite / SQLite3 Schema & Seed Models',
        'MongoDB Atlas Document Store',
        'Upstash Redis In-Memory Caching',
        'SQLAlchemy Object Relational Mapper',
        'ACID Transactions & Data Integrity'
      ]
    },
    {
      title: 'CLOUD, TOOLS & DEPLOYMENT',
      skills: [
        'Vercel Edge Frontend Deployment',
        'Render Cloud Backend (render.yaml)',
        'Docker & Containerized Microservices',
        'Git & GitHub Collaborative Workflow',
        'Vite Development Tooling & Rollup',
        'Postman API Testing & Inspection'
      ]
    }
  ];

  return (
    <div className="pt-14 pb-10 border-t border-[#E8E3D9] font-mono">
      {/* Section Sub-Header */}
      <div className="flex items-center gap-3 mb-6">
        <span className="text-xs text-[#967046] font-semibold tracking-widest uppercase">// COMPLETE TOOLKIT</span>
        <div className="h-px bg-[#E8E3D9] flex-1" />
      </div>

      <div className="mb-10 max-w-3xl">
        <h3 className="text-2xl sm:text-3xl font-black text-[#141413] uppercase tracking-tight">
          UNIFIED TECHNICAL CAPABILITIES
        </h3>
        <p className="text-xs sm:text-sm text-[#66615A] font-sans mt-1 leading-relaxed font-normal">
          The verified end-to-end technologies, languages, database systems, and deployment tooling I use across production software projects.
        </p>
      </div>

      {/* Editorial Capability Columns Grid (3 Columns on Desktop, 2 on Tablet, 1 on Mobile) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
        {capabilities.map((group, idx) => {
          const isHovered = hoveredCol === idx;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              onMouseEnter={() => setHoveredCol(idx)}
              onMouseLeave={() => setHoveredCol(null)}
              className="space-y-3.5 border-l-2 border-[#E8E3D9] pl-5 transition-all relative group"
            >
              {/* Subtle Accent Line on Hover */}
              <div
                className={`absolute top-0 left-[-2px] bottom-0 w-[2px] transition-colors ${
                  isHovered ? 'bg-[#967046]' : 'bg-transparent'
                }`}
              />

              {/* Capability Group Title */}
              <h4 className={`text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors flex items-center justify-between ${
                isHovered ? 'text-[#967046]' : 'text-[#141413]'
              }`}>
                <span>{group.title}</span>
              </h4>

              {/* Clean Bulleted Skill List */}
              <ul className="space-y-2 text-xs font-sans">
                {group.skills.map((skill, sIdx) => (
                  <li
                    key={sIdx}
                    className={`flex items-start gap-2 transition-colors ${
                      isHovered ? 'text-[#141413]' : 'text-[#66615A]'
                    }`}
                  >
                    <span className={`text-[11px] shrink-0 font-mono mt-0.5 ${isHovered ? 'text-[#967046] font-bold' : 'text-[#A69E93]'}`}>▸</span>
                    <span className="leading-snug">{skill}</span>
                  </li>
                ))}
              </ul>

            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
