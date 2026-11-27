import React from 'react';
import { Github, FileText, ArrowUp, Film } from 'lucide-react';

interface FooterProps {
  onReplayIntro?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#F3EFE9] border-t border-[#E8E3D9] py-12 font-mono text-[#716D64] select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation & Links */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-xs">
          <div className="text-center sm:text-left">
            <span className="font-bold text-[#141413] block tracking-wider">
              DARSHAN PRABHU K
            </span>
            <span className="text-[11px] text-[#716D64]">
              AI & DATA SCIENCE ENGINEER &bull; SAPTHAGIRI NPS UNIVERSITY
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-medium">
            <a
              href="https://github.com/alaghattadarshan-glitch"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#141413] transition-colors flex items-center gap-1.5 min-h-[44px]"
            >
              <Github className="w-4 h-4" />
              <span>GITHUB</span>
            </a>

            <a
              href="/assets/resume/darshan-prabhu-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#141413] transition-colors flex items-center gap-1.5 min-h-[44px]"
            >
              <FileText className="w-4 h-4" />
              <span>RESUME</span>
            </a>

            {onReplayIntro && (
              <button
                onClick={onReplayIntro}
                className="hover:text-[#141413] transition-colors flex items-center gap-1.5 min-h-[44px] cursor-pointer"
                title="Replay Cinematic Intro"
              >
                <Film className="w-3.5 h-3.5 text-[#967046]" />
                <span>REPLAY INTRO</span>
              </button>
            )}

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-lg bg-white hover:bg-[#FAF8F5] text-[#141413] border border-[#E8E3D9] transition-colors flex items-center gap-1.5 min-h-[44px] cursor-pointer shadow-sm"
              title="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#967046]" />
              <span>TOP</span>
            </button>
          </div>
        </div>

        <div className="pt-8 text-center text-[10px] text-[#A69E93] border-t border-[#E8E3D9] mt-8">
          &copy; {new Date().getFullYear()} DARSHAN PRABHU K. LOCAL RESEARCH PORTFOLIO EXPERIENCE.
        </div>

      </div>
    </footer>
  );
};
