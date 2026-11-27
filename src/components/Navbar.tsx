import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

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
      particleCount: 40,
      spread: 55,
      origin: { y: 0.6 },
      colors: ['#967046', '#C5A059', '#141413', '#FAF8F5']
    });
  };

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#FAF8F5]/85 backdrop-blur-md border-b border-[#E8E3D9] font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Brand Identity */}
          <a
            href="#home"
            className="text-xs sm:text-sm font-bold text-[#141413] tracking-widest uppercase hover:text-[#967046] transition-colors py-2 flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-[#967046] inline-block shadow-sm shadow-[#967046]/40" />
            <span>DARSHAN PRABHU K</span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold text-[#66615A]">
            {navLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#141413] transition-colors py-2 tracking-wider"
              >
                {link.name}
              </a>
            ))}

            <a
              href="/assets/resume/darshan-prabhu-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={triggerConfetti}
              className="px-4 py-2 rounded-xl bg-[#141413] hover:bg-[#2C2926] text-[#FAF8F5] font-bold transition-all flex items-center gap-1.5 uppercase text-[11px] shadow-sm hover:scale-[1.02] active:scale-[0.98] border border-[#141413]"
            >
              <span>RESUME</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A059]" />
            </a>
          </nav>

          {/* Mobile Actions: Resume + Hamburger Toggle */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <a
              href="/assets/resume/darshan-prabhu-resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={triggerConfetti}
              className="px-3.5 py-1.5 rounded-xl bg-[#141413] hover:bg-[#2C2926] text-[#FAF8F5] font-bold text-xs uppercase flex items-center gap-1 min-h-[36px] shadow-sm"
            >
              <span>RESUME</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A059]" />
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white border border-[#E8E3D9] text-[#141413] hover:text-[#967046] focus:outline-none min-h-[38px] min-w-[38px] flex items-center justify-center transition-colors shadow-sm"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#141413]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu & Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#141413]/50 backdrop-blur-sm"
              aria-hidden="true"
            />

            {/* Slide-over Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed inset-y-0 right-0 w-full max-w-xs bg-[#FAF8F5] border-l border-[#E8E3D9] shadow-2xl p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div className="space-y-6 pt-16">
                <div className="flex items-center justify-between pb-4 border-b border-[#E8E3D9]">
                  <span className="text-xs font-mono font-bold tracking-widest text-[#967046] uppercase">
                    NAVIGATION
                  </span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 rounded text-[#66615A] hover:text-[#141413]"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="flex flex-col space-y-1 font-mono">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={handleLinkClick}
                      className="px-3 py-3 rounded-xl text-sm font-semibold text-[#141413] hover:text-[#967046] hover:bg-[#F3EFE9] transition-colors flex items-center justify-between group"
                    >
                      <span>{link.name}</span>
                      <ChevronRight className="w-4 h-4 text-[#967046] group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#E8E3D9] space-y-3 font-mono">
                <a
                  href="/assets/resume/darshan-prabhu-resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    triggerConfetti();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#141413] text-[#FAF8F5] font-bold text-xs uppercase flex items-center justify-center gap-1.5 shadow-md active:bg-[#2C2926]"
                >
                  <span>VIEW RESUME</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C5A059]" />
                </a>

                <div className="text-center text-[10px] text-[#716D64] pt-1">
                  SAPTHAGIRI NPS UNIVERSITY &bull; CS ENGINEERING
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
