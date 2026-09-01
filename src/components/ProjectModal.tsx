import React, { useState } from 'react';
import { Project } from '../data/projects';
import { X, Github, ExternalLink, ShieldAlert, Zap, CheckCircle2, RefreshCw, Cpu, AlertTriangle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [selectedPreset, setSelectedPreset] = useState<number>(0);
  const [stockOutSimulated, setStockOutSimulated] = useState<boolean>(false);

  if (!project) return null;

  const isDietCorner = project.id === 'diet-corner';

  const presets = [
    {
      name: 'High Protein (45g Target)',
      protein: 45,
      carbs: 35,
      calories: 520,
      budget: 250,
      solvedIngredients: [
        { name: 'Air-Fried Fresh Paneer', grams: 140, proteinG: 26 },
        { name: 'Quinoa Grain Bowl Base', grams: 110, proteinG: 12 },
        { name: 'Steamed Broccoli & Pepper Mix', grams: 90, proteinG: 7 }
      ]
    },
    {
      name: 'Keto Lean (40g Target)',
      protein: 40,
      carbs: 15,
      calories: 460,
      budget: 280,
      solvedIngredients: [
        { name: 'Air-Fried Fresh Paneer', grams: 160, proteinG: 30 },
        { name: 'Avocado & Herb Dressing', grams: 45, proteinG: 3 },
        { name: 'Sautéed Spinach & Almonds', grams: 85, proteinG: 7 }
      ]
    },
    {
      name: 'Balanced Fitness (35g Target)',
      protein: 35,
      carbs: 55,
      calories: 500,
      budget: 220,
      solvedIngredients: [
        { name: 'Air-Fried Fresh Paneer', grams: 120, proteinG: 22 },
        { name: 'Brown Rice & Lentil Mix', grams: 150, proteinG: 9 },
        { name: 'Roasted Vegetables', grams: 80, proteinG: 4 }
      ]
    }
  ];

  const currentPreset = presets[selectedPreset];

  const ingredientsToDisplay = currentPreset.solvedIngredients.map(ing => {
    if (stockOutSimulated && ing.name === 'Air-Fried Fresh Paneer') {
      return { name: 'Air-Fried Organic Tofu (Substituted)', grams: 155, proteinG: 25 };
    }
    return ing;
  });

  const totalProtein = ingredientsToDisplay.reduce((acc, curr) => acc + curr.proteinG, 0);

  const handleSimulateStockOut = () => {
    setStockOutSimulated(!stockOutSimulated);
    if (!stockOutSimulated) {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.5 },
        colors: ['#00f0ff', '#10b981', '#ffffff']
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-xl overflow-y-auto font-mono">
      <div
        className="relative w-full max-w-4xl surface-card rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl bg-slate-900/95 space-y-6 my-8 max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs">
            <span className="px-3 py-1 rounded bg-slate-950 text-cyan-400 border border-slate-800 font-bold">
              {project.number} / {project.category}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-sans uppercase">
            {project.title}
          </h2>
          <p className="text-xs sm:text-sm text-cyan-400 font-semibold">
            {project.subtitle}
          </p>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
          {project.description}
        </p>

        {/* Problem vs Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-1.5">
            <span className="font-bold text-rose-400 uppercase text-[10px] block">
              Core Problem:
            </span>
            <p className="text-slate-300 font-sans leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 space-y-1.5">
            <span className="font-bold text-emerald-400 uppercase text-[10px] block">
              Engineering Solution:
            </span>
            <p className="text-slate-300 font-sans leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* EMBEDDED PU LP MILP DEMO (IF AI DIET CORNER) */}
        {isDietCorner && (
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="font-bold text-cyan-400 uppercase">
                Interactive PuLP MILP Solver & Substitution Engine
              </span>
              <span className="text-[10px] text-emerald-400 font-bold">FastAPI Backend Solver</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-5 space-y-3">
                <span className="text-[10px] text-slate-400 uppercase block">Select Macro Preset:</span>
                <div className="space-y-1.5">
                  {presets.map((preset, idx) => (
                    <button
                      key={preset.name}
                      onClick={() => setSelectedPreset(idx)}
                      className={`w-full p-2.5 rounded-lg text-left text-xs transition-all border ${
                        selectedPreset === idx
                          ? 'bg-slate-900 border-cyan-400 text-white font-bold'
                          : 'bg-slate-950/80 border-slate-800 text-slate-400'
                      }`}
                    >
                      <div className="flex justify-between">
                        <span>{preset.name.split(' ')[0]}</span>
                        <span className="text-cyan-400">{preset.protein}g P</span>
                      </div>
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleSimulateStockOut}
                  className={`w-full py-2 px-3 rounded-lg text-[11px] font-bold transition-all border flex items-center justify-center gap-1.5 ${
                    stockOutSimulated
                      ? 'bg-orange-950 border-orange-500 text-orange-300'
                      : 'bg-slate-900 text-slate-300 border-slate-700'
                  }`}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${stockOutSimulated ? 'animate-spin' : ''}`} />
                  <span>{stockOutSimulated ? 'Reset Paneer Stock' : 'Simulate Stock-Out: Paneer'}</span>
                </button>
              </div>

              <div className="md:col-span-7 space-y-2">
                <span className="text-[10px] text-slate-400 uppercase block">Solved Gram Portions:</span>
                
                {stockOutSimulated && (
                  <div className="p-2 rounded bg-orange-950/80 border border-orange-500/40 text-[10px] text-orange-200">
                    Auto-substituted "Air-Fried Organic Tofu" (155g) for Fresh Paneer.
                  </div>
                )}

                {ingredientsToDisplay.map((ing, i) => (
                  <div key={i} className="p-2.5 rounded bg-slate-900 border border-slate-800 flex justify-between text-[11px]">
                    <span className={ing.name.includes('Substituted') ? 'text-orange-300 font-bold' : 'text-slate-200'}>
                      {ing.name}
                    </span>
                    <span className="text-cyan-300 font-bold">{ing.grams}g</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Features List */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Full Technical Feature Set:
          </span>
          <div className="space-y-2 text-xs font-sans">
            {project.features.map((feat, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span className="text-slate-200">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Breakdown */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
            Verified Stack Tags:
          </span>
          <div className="flex flex-wrap gap-2 text-xs">
            {Object.values(project.technologies).flat().map(t => (
              <span key={t} className="px-2.5 py-1 rounded bg-slate-950 text-slate-200 border border-slate-800 text-[11px]">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold border border-slate-700 flex items-center gap-2"
            >
              <Github className="w-4 h-4 text-cyan-400" />
              <span>GitHub Repo</span>
            </a>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg bg-emerald-950 hover:bg-emerald-900 text-emerald-300 font-bold border border-emerald-800 flex items-center gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-lg bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
