import React from 'react';
import { Project } from '../data/projects';
import { Github, ExternalLink, Sparkles, CheckCircle2, ChevronRight, Layers, Cpu, ShieldCheck } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelect }) => {
  const getCategoryBadgeColor = (category: Project['category']) => {
    switch (category) {
      case 'AI & GenAI':
        return 'bg-emerald-950/80 text-emerald-400 border-emerald-500/40';
      case 'Machine Learning':
        return 'bg-cyan-950/80 text-cyan-400 border-cyan-500/40';
      case 'Full-Stack':
        return 'bg-indigo-950/80 text-indigo-400 border-indigo-500/40';
      case 'Data Science':
        return 'bg-amber-950/80 text-amber-400 border-amber-500/40';
      case 'Real-Time Systems':
        return 'bg-purple-950/80 text-purple-400 border-purple-500/40';
      default:
        return 'bg-slate-900 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 border border-slate-800 flex flex-col justify-between h-full group hover:border-slate-700">
      
      {/* Top Metadata */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getCategoryBadgeColor(project.category)}`}>
            {project.category}
          </span>
          {project.featured && (
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Featured
            </span>
          )}
        </div>

        {/* Title & Subtitle */}
        <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
          {project.title}
        </h3>
        
        <p className="text-xs text-slate-400 font-mono mt-1 font-medium">
          {project.subtitle}
        </p>

        {/* Description */}
        <p className="text-xs text-slate-300 mt-3 line-clamp-3 leading-relaxed">
          {project.description}
        </p>

        {/* Problem / Solution Highlight Box */}
        <div className="mt-4 p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs">
          <div>
            <span className="font-bold text-rose-400 uppercase text-[10px] tracking-wider font-mono block">
              Core Problem:
            </span>
            <p className="text-slate-300 text-[11px] line-clamp-2 mt-0.5">
              {project.problem}
            </p>
          </div>
          <div className="pt-1.5 border-t border-slate-900">
            <span className="font-bold text-emerald-400 uppercase text-[10px] tracking-wider font-mono block">
              Engineering Solution:
            </span>
            <p className="text-slate-300 text-[11px] line-clamp-2 mt-0.5">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Features Bullet List */}
        <div className="mt-4 space-y-1.5">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
            Key Features:
          </span>
          {project.features.slice(0, 3).map((feat, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
              <span className="line-clamp-1">{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Actions & Tech Tags */}
      <div className="mt-6 pt-4 border-t border-slate-800/80 space-y-3">
        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-1.5">
          {Object.values(project.technologies).flat().slice(0, 5).map(tech => (
            <span key={tech} className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800 text-[10px] font-mono">
              {tech}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-between gap-2 pt-2">
          <button
            onClick={() => onSelect(project)}
            className="text-xs font-bold text-slate-200 hover:text-cyan-400 flex items-center gap-1 transition-colors"
          >
            <span>Details & Architecture</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white transition-colors"
              title="GitHub Repository"
            >
              <Github className="w-4 h-4" />
            </a>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-400 hover:text-emerald-300 transition-colors"
                title="Live Demo"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>

    </div>
  );
};
