import React, { useState } from 'react';
import { Menu, X, FileText, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'HOME', href: '#home' },
    { name: 'ABOUT', href: '#about' },
    { name: 'EXPERTISE', href: '#expertise' },
    { name: 'SKILLS', href: '#skills' },
    { name: 'PROJECTS', href: '#projects' },
    { name: 'JOURNEY', href: '#journey' },
    { name: 'CONTACT', href: '#contact' }
  ];

  const triggerConfetti = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-900/80 font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Identity */}
        <a href="#home" className="text-xs sm:text-sm font-bold text-white tracking-widest uppercase hover:text-cyan-400 transition-colors">
          // DARSHAN PRABHU K
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-slate-300">
          {navLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-cyan-400 transition-colors"
            >
              {link.name}
            </a>
          ))}

          <a
            href="/assets/resume/darshan-prabhu-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={triggerConfetti}
            className="px-3.5 py-1.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold transition-all flex items-center gap-1.5 uppercase text-[11px]"
          >
            <span>RESUME</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </nav>

        {/* Mobile Hamburger Toggle Button */}
        <div className="flex items-center gap-3 lg:hidden">
          <a
            href="/assets/resume/darshan-prabhu-resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={triggerConfetti}
            className="px-3 py-1 rounded bg-cyan-400 text-slate-950 font-bold text-[10px] uppercase flex items-center gap-1"
          >
            <span>RESUME</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/95 border-b border-slate-900 px-4 py-6 font-mono text-xs space-y-4 shadow-2xl">
          <div className="flex flex-col space-y-3">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-3 rounded-lg hover:bg-slate-900 text-slate-200 hover:text-cyan-400 font-bold transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}

    </header>
  );
};
