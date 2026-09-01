import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Globe, ArrowUpRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Contact: React.FC = () => {
  const email = 'alaghattadarshan@gmail.com';
  const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent("Portfolio — Let's Connect")}&body=${encodeURIComponent("Hi Darshan,\n\nI saw your portfolio and would love to connect!")}`;

  const triggerConfetti = () => {
    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.75 },
      colors: ['#00f0ff', '#10b981', '#ffffff']
    });
  };

  return (
    <section id="contact" className="py-32 bg-slate-950 border-t border-slate-900 relative font-sans overflow-hidden">
      
      {/* Subtle Atmospheric Radial Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[400px] bg-cyan-500/8 blur-[160px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        
        {/* Main Heading: LET'S BUILD */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-2"
        >
          <span className="font-mono text-xs text-cyan-400 font-bold tracking-widest uppercase block mb-3">
            // CONTACT
          </span>
          <h2 className="text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-black text-white uppercase font-mono tracking-tighter leading-none">
            LET'S BUILD
          </h2>
        </motion.div>

        {/* Supporting Message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed font-normal"
        >
          Open to AI/ML internships, meaningful collaborations, and conversations about building useful technology.
        </motion.p>

        {/* Main CTA Button: STAY IN TOUCH */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10"
        >
          <a
            href={mailtoUrl}
            onClick={triggerConfetti}
            className="group relative inline-flex items-center gap-3 px-8 py-4 text-sm font-mono font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 rounded-full transition-all duration-300 shadow-xl shadow-cyan-500/10 hover:scale-[1.03] uppercase tracking-wider"
          >
            <span>STAY IN TOUCH</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </motion.div>

        {/* Clickable Display Email */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-6 font-mono text-xs sm:text-sm text-slate-400 hover:text-cyan-400 transition-colors"
        >
          <a href={mailtoUrl} className="underline underline-offset-4 decoration-slate-800 hover:decoration-cyan-400">
            {email}
          </a>
        </motion.div>

        {/* Social Icons Row */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-10 flex items-center justify-center gap-4"
        >
          {/* Email Icon */}
          <a
            href={mailtoUrl}
            className="w-11 h-11 rounded-full surface-card border border-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:scale-110 transition-all shadow-md"
            title="Send Email"
          >
            <Mail className="w-4 h-4" />
          </a>

          {/* GitHub Icon */}
          <a
            href="https://github.com/alaghattadarshan-glitch"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-full surface-card border border-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:scale-110 transition-all shadow-md"
            title="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>

          {/* Live Portfolio Link */}
          <a
            href="https://darshanprabhu.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-full surface-card border border-slate-800 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:scale-110 transition-all shadow-md"
            title="Previous Live Portfolio"
          >
            <Globe className="w-4 h-4" />
          </a>
        </motion.div>

      </div>
    </section>
  );
};
