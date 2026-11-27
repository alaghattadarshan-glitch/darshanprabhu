import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, ArrowUpRight, Linkedin, Quote, BookOpen, Target, TrendingUp, Lightbulb, Users, CheckCircle2, Code2, Cloud, Sparkles, Binary } from 'lucide-react';

export const EducationTimeline: React.FC = () => {
  const journey = [
    {
      period: '2024 — 2028 (EXPECTED)',
      title: 'B.E. Computer Science Engineering',
      institution: 'Sapthagiri NPS University, Bengaluru',
      detail: 'Current CGPA: 8.3 • Specializing in Data Science, Machine Learning Regressors & AI Solvers'
    },
    {
      period: '2025 — PRESENT',
      title: 'AI & Data Science Open-Source Engineering',
      institution: 'Independent Open-Source Software Development',
      detail: 'Formulated PuLP MILP meal solver, trained XGBoost quantile regression models, and built multithreaded Web Worker applications.'
    }
  ];

  const values = [
    {
      title: 'DISCIPLINE',
      desc: 'Showing up every day and staying fiercely committed to long-term engineering rigor.',
      icon: Target
    },
    {
      title: 'CONSISTENCY',
      desc: 'Small daily improvements create massive, compounding technical mastery over time.',
      icon: TrendingUp
    },
    {
      title: 'CURIOSITY',
      desc: 'Always exploring data anomalies, edge cases, and emerging AI research architectures.',
      icon: Lightbulb
    },
    {
      title: 'GROWTH MINDSET',
      desc: 'Treating all complex distributed and algorithmic challenges as opportunities to learn.',
      icon: Users
    }
  ];

  const currentLearnings = [
    {
      title: 'Data Structures & Algorithms',
      category: 'FUNDAMENTALS',
      desc: 'Deepening core computer science algorithmic problem-solving and off-main-thread concurrent visualizers.',
      icon: Code2
    },
    {
      title: 'GenAI & Agentic Architectures',
      category: 'AI & LLMS',
      desc: 'Mastering LLM context window optimization, structured outputs, and autonomous multi-agent systems.',
      icon: Sparkles
    },
    {
      title: 'Cloud & Distributed Infrastructure',
      category: 'INFRASTRUCTURE',
      desc: 'Deploying scalable data pipelines, edge microservices, and containerized Docker environments.',
      icon: Cloud
    },
    {
      title: 'Advanced Statistical Modeling',
      category: 'DATA SCIENCE',
      desc: 'Quantile regression risk envelopes, meteorological imputation, and time-series feature pipelines.',
      icon: Binary
    }
  ];

  return (
    <section id="journey" className="scroll-mt-20 py-20 lg:py-28 bg-[#FAF8F5] border-t border-[#E8E3D9] relative font-mono overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* ========================================================
            ROW 1: JOURNEY TIMELINE & PHILOSOPHY
           ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left: Engineering Journey Animated Line */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-3">
              <span className="text-xs text-[#967046] font-semibold tracking-widest uppercase">// JOURNEY</span>
              <div className="h-px w-12 bg-[#E8E3D9]" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-[#141413] uppercase tracking-tight">
              ENGINEERING JOURNEY
            </h2>

            <div className="space-y-8 relative pl-6 border-l-2 border-[#E8E3D9] text-xs">
              {journey.map((m, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="relative space-y-1.5 group"
                >
                  <span className="w-3 h-3 rounded-full bg-[#967046] border-2 border-[#FAF8F5] absolute -left-[31px] top-1.5 transition-transform shadow-sm" />
                  
                  <span className="text-[11px] text-[#967046] font-bold block tracking-wider">
                    {m.period}
                  </span>

                  <h3 className="text-base font-bold text-[#141413] font-sans">
                    {m.title}
                  </h3>

                  <p className="text-xs text-[#48443F] font-sans font-medium">
                    {m.institution}
                  </p>

                  <p className="text-xs text-[#66615A] font-sans leading-relaxed font-normal">
                    {m.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Academic Narrative Detail */}
            <div className="surface-card rounded-2xl p-5 border border-[#E8E3D9] bg-white shadow-sm space-y-2.5 font-sans text-xs">
              <div className="flex items-center gap-2 font-mono font-semibold text-[#141413]">
                <BookOpen className="w-4 h-4 text-[#967046]" />
                <span>Academic & Engineering Philosophy</span>
              </div>
              <p className="text-[#66615A] leading-relaxed font-normal">
                Currently pursuing higher education at Sapthagiri NPS University while independently building production-grade full-stack applications. Dedicated to understanding complete system architecture — from database schemas and REST endpoints to Machine Learning models and optimization solvers.
              </p>
            </div>
          </div>

          {/* Right: Personal Philosophy & Verified Certifications */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Philosophy Card */}
            <div className="surface-card p-6 sm:p-7 rounded-3xl border border-[#E8E3D9] space-y-5 relative bg-white shadow-md">
              <Quote className="w-12 h-12 text-[#967046]/10 absolute top-6 right-6 pointer-events-none" />

              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#967046] font-mono">
                // PERSONAL PHILOSOPHY
              </h4>

              <blockquote className="text-base sm:text-lg font-normal text-[#141413] leading-relaxed font-serif italic">
                "Build a strong engineering foundation to become a better data scientist. Keep learning, stay curious, and let data tell the story."
              </blockquote>

              <div className="pt-3 border-t border-[#E8E3D9] space-y-2.5 font-sans text-xs">
                <div className="flex items-center gap-2 text-[#48443F]">
                  <CheckCircle2 className="w-4 h-4 text-[#967046] shrink-0" />
                  <span>Hands-on with Agentic AI & Prompt Engineering</span>
                </div>
                <div className="flex items-center gap-2 text-[#48443F]">
                  <CheckCircle2 className="w-4 h-4 text-[#967046] shrink-0" />
                  <span>Practicing Data Structures & Algorithmic Concurrency</span>
                </div>
                <div className="flex items-center gap-2 text-[#48443F]">
                  <CheckCircle2 className="w-4 h-4 text-[#967046] shrink-0" />
                  <span>Verified open-source projects on GitHub</span>
                </div>
              </div>
            </div>

            {/* Certifications CTA */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#967046] font-semibold tracking-widest uppercase">// CREDENTIALS</span>
              </div>

              <a
                href="https://www.linkedin.com/in/darshan-prabhu-k-63275231b/details/certifications/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-4 rounded-2xl bg-[#141413] hover:bg-[#2C2926] text-[#FAF8F5] border border-[#141413] font-bold text-xs flex items-center justify-between transition-all shadow-md group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="w-5 h-5 text-[#C5A059] shrink-0" />
                  <span className="uppercase tracking-wider">VIEW MY CERTIFICATIONS ON LINKEDIN</span>
                </div>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#C5A059] group-hover:text-white" />
              </a>
            </motion.div>

          </div>

        </div>

        {/* ========================================================
            ROW 2: BEYOND TECHNOLOGY (CORE PROFESSIONAL VALUES)
           ======================================================== */}
        <div className="pt-8 border-t border-[#E8E3D9]">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs text-[#967046] font-semibold tracking-widest uppercase">// VALUES</span>
            <div className="h-px bg-[#E8E3D9] flex-1" />
          </div>

          <div className="mb-8 max-w-3xl">
            <h3 className="text-2xl sm:text-3xl font-black text-[#141413] uppercase tracking-tight">
              BEYOND TECHNOLOGY
            </h3>
            <p className="text-xs sm:text-sm text-[#66615A] font-sans mt-1 leading-relaxed font-normal">
              Data and code are tools. The real engineering happens in the mindset. These core professional pillars drive my work and analytical rigor every single day.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((v, idx) => {
              const Icon = v.icon;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="surface-card rounded-2xl p-5 border border-[#E8E3D9] bg-white hover:border-[#C5A059] shadow-sm hover:shadow-md transition-all space-y-2.5"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#FAF8F5] border border-[#E8E3D9] flex items-center justify-center text-[#967046]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h4 className="text-sm font-bold text-[#141413] tracking-wide uppercase">
                    {v.title}
                  </h4>
                  <p className="text-xs text-[#66615A] font-sans leading-relaxed font-normal">
                    {v.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ========================================================
            ROW 3: CURRENTLY LEARNING (ACTIVE CURRICULUM)
           ======================================================== */}
        <div className="pt-8 border-t border-[#E8E3D9]">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xs text-[#967046] font-semibold tracking-widest uppercase">// CONTINUOUS LEARNING</span>
            <div className="h-px bg-[#E8E3D9] flex-1" />
          </div>

          <div className="mb-8 max-w-3xl">
            <h3 className="text-2xl sm:text-3xl font-black text-[#141413] uppercase tracking-tight">
              ACTIVE TECHNICAL FOCUS
            </h3>
            <p className="text-xs sm:text-sm text-[#66615A] font-sans mt-1 leading-relaxed font-normal">
              My active technical curriculum and areas of deep research focus.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {currentLearnings.map((l, idx) => {
              const Icon = l.icon;

              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="surface-card rounded-2xl p-5 border border-[#E8E3D9] bg-white hover:border-[#C5A059] shadow-sm hover:shadow-md transition-all space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-medium tracking-wider text-[#967046] px-2 py-0.5 rounded bg-[#FAF8F5] border border-[#E8E3D9]">
                      {l.category}
                    </span>
                    <Icon className="w-4 h-4 text-[#967046]" />
                  </div>
                  <h4 className="text-sm font-bold text-[#141413] tracking-wide font-sans">
                    {l.title}
                  </h4>
                  <p className="text-xs text-[#66615A] font-sans leading-relaxed font-normal">
                    {l.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
