import React from 'react';
import { GraduationCap, Award, BookOpen, Quote, CheckCircle2, FileText, Github } from 'lucide-react';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-slate-950/90 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left: Education & Academic Bio */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-cyan-400">
              <GraduationCap className="w-4 h-4 text-cyan-400" />
              <span>Academic Background</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Education & Engineering Philosophy
            </h2>

            <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4 bg-slate-900/80">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Sapthagiri NPS University
                  </h3>
                  <p className="text-xs font-mono text-cyan-400 font-semibold mt-1">
                    Student • Computer Science / Data Science Track
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                  Active Student
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Currently pursuing higher education at Sapthagiri NPS University while independently building production-grade full-stack applications. Dedicated to understanding complete system architecture — from database schemas and REST endpoints to Machine Learning models and optimization solvers.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                  <span className="font-bold text-slate-200 block flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    Data Science Foundations
                  </span>
                  <span className="text-slate-400 text-[11px]">
                    Actively mastering data analytics, statistical distributions, and ML regression models.
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                  <span className="font-bold text-slate-200 block flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-emerald-400" />
                    Full-Stack Mastery
                  </span>
                  <span className="text-slate-400 text-[11px]">
                    Building end-to-end applications to understand complete data flow in real-world systems.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Personal Philosophy Card */}
          <div className="lg:col-span-5">
            <div className="glass-card p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-6 relative bg-gradient-to-br from-slate-900 to-slate-950">
              <Quote className="w-10 h-10 text-cyan-500/20 absolute top-6 right-6" />

              <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-mono">
                Personal Philosophy
              </h4>

              <blockquote className="text-base sm:text-lg font-medium text-slate-100 leading-snug italic">
                "Build a strong engineering foundation to become a better data scientist. Keep learning, stay curious, and let data tell the story."
              </blockquote>

              <div className="pt-4 border-t border-slate-800 space-y-3">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Hands-on with Agentic AI & Prompt Engineering</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Practicing Data Structures & Algorithmic Concurrency</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Verified open-source projects on GitHub</span>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <a
                  href="/assets /resume /Darshan_Prabhu_K_Resume (1).pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white border border-slate-700 text-center flex items-center justify-center gap-2"
                >
                  <FileText className="w-4 h-4 text-cyan-400" />
                  <span>Download Resume PDF</span>
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
