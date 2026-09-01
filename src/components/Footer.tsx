import React from 'react';
import { Github, FileText, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 font-mono text-slate-400 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation & Links */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-xs">
          <div className="text-center sm:text-left">
            <span className="font-extrabold text-slate-100 block tracking-wider">
              DARSHAN PRABHU K
            </span>
            <span className="text-[11px] text-slate-400">
              AI & DATA SCIENCE ENGINEER • SAPTHAGIRI NPS UNIVERSITY
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-bold">
            <a
              href="https://github.com/alaghattadarshan-glitch"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 transition-colors flex items-center gap-1 min-h-[44px]"
            >
              <Github className="w-4 h-4" />
              <span>GITHUB</span>
            </a>

            <a
              href="/assets/resume/darshan-prabhu-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-400 transition-colors flex items-center gap-1 min-h-[44px]"
            >
              <FileText className="w-4 h-4" />
              <span>RESUME</span>
            </a>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded bg-slate-900 hover:bg-slate-800 text-cyan-400 border border-slate-800 transition-colors flex items-center gap-1 min-h-[44px]"
              title="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>TOP</span>
            </button>
          </div>
        </div>

        <div className="pt-8 text-center text-[10px] text-slate-400 border-t border-slate-900/60 mt-8">
          © {new Date().getFullYear()} DARSHAN PRABHU K. LOCAL RESEARCH PORTFOLIO EXPERIENCE.
        </div>

      </div>
    </footer>
  );
};
