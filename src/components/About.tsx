import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-slate-950/95 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-10">
          <span className="font-mono text-xs text-cyan-400 font-bold tracking-widest">// ABOUT ME</span>
          <div className="h-px bg-slate-800 flex-1" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Short Paragraph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-4"
          >
            <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight font-sans leading-snug">
              Building practical software products powered by AI, Machine Learning, and robust Data Science foundations.
            </h2>
            
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans font-normal">
              I am a Computer Science Engineering student at Sapthagiri NPS University. I combine core software engineering principles with data science, optimization solvers, and machine learning models to build production-ready applications.
            </p>
          </motion.div>

          {/* Right Column: Compact Academic Spec Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-5 font-mono text-xs space-y-3"
          >
            <div className="surface-card rounded-xl p-4 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-slate-400 text-[10px] uppercase block">Institution</span>
                <span className="text-white font-bold">Sapthagiri NPS University</span>
              </div>
              <GraduationCap className="w-5 h-5 text-cyan-400" />
            </div>

            <div className="surface-card rounded-xl p-4 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-slate-400 text-[10px] uppercase block">Degree Program</span>
                <span className="text-white font-bold">Computer Science Engineering</span>
              </div>
              <BookOpen className="w-5 h-5 text-emerald-400" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="surface-card rounded-xl p-4 border border-slate-800">
                <span className="text-slate-400 text-[10px] uppercase block">CGPA</span>
                <span className="text-emerald-400 font-bold text-base">8.3</span>
              </div>

              <div className="surface-card rounded-xl p-4 border border-slate-800">
                <span className="text-slate-400 text-[10px] uppercase block">Graduation</span>
                <span className="text-cyan-400 font-bold text-base">Class of 2028</span>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
