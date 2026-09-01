import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, ArrowUpRight, Linkedin } from 'lucide-react';

export const EducationTimeline: React.FC = () => {
  const journey = [
    {
      period: '2024 — 2028 (EXPECTED)',
      title: 'Computer Science Engineering',
      institution: 'Sapthagiri NPS University',
      detail: 'Current CGPA: 8.3 • Specializing in Data Science, Machine Learning Regressors & AI Solvers'
    },
    {
      period: '2025 — PRESENT',
      title: 'AI & Data Science Open-Source Engineering',
      institution: 'Independent Open-Source Software Development',
      detail: 'Formulated PuLP MILP meal solver, XGBoost quantile regression models, and multithreaded Web Worker applications.'
    }
  ];

  return (
    <section id="journey" className="py-20 bg-slate-950 border-t border-slate-900 relative font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Engineering Journey Animated Line */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-3">
              <span className="text-xs text-cyan-400 font-bold tracking-widest uppercase">// JOURNEY</span>
              <div className="h-px w-12 bg-slate-800" />
            </div>

            <h2 className="text-3xl font-black text-white uppercase tracking-tight">
              ENGINEERING JOURNEY
            </h2>

            <div className="space-y-8 relative pl-6 border-l border-slate-800 text-xs">
              {journey.map((m, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.2 }}
                  className="relative space-y-1.5 group"
                >
                  <span className="w-3 h-3 rounded-full bg-cyan-400 border-4 border-slate-950 absolute -left-[31px] top-1 group-hover:scale-125 transition-transform" />
                  
                  <span className="text-[11px] text-cyan-400 font-bold block">
                    {m.period}
                  </span>

                  <h3 className="text-base font-bold text-white font-sans">
                    {m.title}
                  </h3>

                  <p className="text-xs text-slate-300 font-sans">
                    {m.institution}
                  </p>

                  <p className="text-xs text-slate-400 font-sans leading-relaxed font-normal">
                    {m.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Verified Certifications via LinkedIn CTA */}
          <div className="lg:col-span-5 space-y-8">
            <div className="flex items-center gap-3">
              <span className="text-xs text-emerald-400 font-bold tracking-widest uppercase">// CERTIFICATIONS</span>
              <div className="h-px w-12 bg-slate-800" />
            </div>

            <h2 className="text-3xl font-black text-white uppercase tracking-tight">
              CERTIFICATIONS
            </h2>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              <p className="text-xs text-slate-300 font-sans leading-relaxed font-normal">
                View my verified professional course certificates, licenses, and technical credentials directly on LinkedIn.
              </p>

              <a
                href="https://www.linkedin.com/in/darshan-prabhu-k-63275231b/details/certifications/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-slate-100 hover:text-white border border-slate-800 hover:border-emerald-400/50 font-bold text-xs flex items-center justify-between transition-all shadow-xl group"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="uppercase tracking-wider">VIEW MY CERTIFICATIONS ON LINKEDIN</span>
                </div>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
};
