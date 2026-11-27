import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Globe, ArrowUpRight, MapPin, Lightbulb } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Contact: React.FC = () => {
  const email = 'alaghattadarshan@gmail.com';
  const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent("Portfolio — Let's Connect")}&body=${encodeURIComponent("Hi Darshan,\n\nI saw your portfolio and would love to connect!")}`;

  const triggerConfetti = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.75 },
      colors: ['#ffffff', '#a1a1aa', '#38bdf8']
    });
  };

  return (
    <section id="contact" className="scroll-mt-20 py-24 lg:py-32 bg-[#FAF8F5] border-t border-[#E8E3D9] relative font-sans overflow-hidden">
      
      {/* Subtle Atmospheric Radial Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[400px] bg-[radial-gradient(circle,rgba(197,160,89,0.14)_0%,transparent_70%)] blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        
        {/* Main Heading: LET'S BUILD */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-2"
        >
          <span className="font-mono text-xs text-[#967046] font-semibold tracking-widest uppercase block mb-3">
            // CONTACT & COLLABORATION
          </span>
          <h2 className="text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-black uppercase font-mono tracking-tighter leading-none text-[#141413]">
            LET'S BUILD
          </h2>
        </motion.div>

        {/* Supporting Message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 text-base sm:text-lg text-[#66615A] max-w-xl leading-relaxed font-normal"
        >
          Open to AI/ML internships, meaningful collaborations, and conversations about building useful technology.
        </motion.p>

        {/* Location & Insight Metadata Badges */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3 font-mono text-xs"
        >
          <div className="surface-card px-4 py-2 rounded-xl border border-[#E8E3D9] bg-white shadow-sm flex items-center gap-2 text-[#141413]">
            <MapPin className="w-3.5 h-3.5 text-[#967046] shrink-0" />
            <span>Bengaluru, Karnataka, India</span>
          </div>
          <div className="surface-card px-4 py-2 rounded-xl border border-[#E8E3D9] bg-white shadow-sm flex items-center gap-2 text-[#141413]">
            <Lightbulb className="w-3.5 h-3.5 text-[#967046] shrink-0" />
            <span>"Build. Learn. Improve. Repeat." 🚀</span>
          </div>
        </motion.div>

        {/* Main CTA Button: STAY IN TOUCH */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8"
        >
          <a
            href={mailtoUrl}
            onClick={triggerConfetti}
            className="group relative inline-flex items-center gap-3 px-8 py-4 text-sm font-mono font-bold text-[#FAF8F5] bg-[#141413] hover:bg-[#2C2926] rounded-full transition-all duration-300 shadow-md hover:scale-[1.02] active:scale-[0.98] uppercase tracking-wider cursor-pointer"
          >
            <span>STAY IN TOUCH</span>
            <ArrowUpRight className="w-4 h-4 text-[#C5A059] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>

        {/* Clickable Display Email */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-6 font-mono text-xs sm:text-sm text-[#967046] hover:text-[#141413] transition-colors"
        >
          <a href={mailtoUrl} className="underline underline-offset-4 decoration-[#E8E3D9] hover:decoration-[#141413]">
            {email}
          </a>
        </motion.div>

        {/* Social Icons Row */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 flex items-center justify-center gap-4"
        >
          {/* Email Icon */}
          <a
            href={mailtoUrl}
            className="w-11 h-11 rounded-full surface-card border border-[#E8E3D9] flex items-center justify-center text-[#141413] hover:border-[#967046] hover:scale-105 transition-all shadow-sm bg-white"
            title="Send Email"
          >
            <Mail className="w-4 h-4 text-[#967046]" />
          </a>

          {/* GitHub Icon */}
          <a
            href="https://github.com/alaghattadarshan-glitch"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-full surface-card border border-[#E8E3D9] flex items-center justify-center text-[#141413] hover:border-[#967046] hover:scale-105 transition-all shadow-sm bg-white"
            title="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>

          {/* Live Portfolio Link */}
          <a
            href="https://darshanprabhu.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-full surface-card border border-[#E8E3D9] flex items-center justify-center text-[#141413] hover:border-[#967046] hover:scale-105 transition-all shadow-sm bg-white"
            title="Previous Live Portfolio"
          >
            <Globe className="w-4 h-4 text-[#967046]" />
          </a>
        </motion.div>

      </div>
    </section>
  );
};
