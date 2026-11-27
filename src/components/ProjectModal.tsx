import React, { useState, useEffect } from 'react';
import { Project } from '../data/projects';
import { X, Github, ExternalLink, CheckCircle2, RefreshCw, AlertTriangle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const [selectedPreset, setSelectedPreset] = useState<number>(0);
  const [stockOutSimulated, setStockOutSimulated] = useState<boolean>(false);

  // Lock body scroll on mobile and desktop when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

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

  const handleSimulateStockOut = () => {
    setStockOutSimulated(!stockOutSimulated);
    if (!stockOutSimulated) {
      confetti({
        particleCount: 30,
        spread: 45,
        origin: { y: 0.5 }
      });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-md overflow-y-auto font-mono"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl surface-card rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-8 border border-[#E8E3D9] shadow-2xl bg-[#FAF8F5] space-y-6 my-auto max-h-[90dvh] overflow-y-auto text-[#141413]"
        onClick={e => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-xl bg-white hover:bg-[#F3EFE9] text-[#141413] border border-[#E8E3D9] transition-colors min-h-[38px] min-w-[38px] flex items-center justify-center z-20 cursor-pointer shadow-sm"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 pr-10">
          <div className="flex items-center gap-2 text-xs">
            <span className="px-3 py-1 rounded-full bg-[#F3EFE9] text-[#967046] border border-[#E8E3D9] font-semibold text-[11px] tracking-wider">
              0{project.number} / {project.category}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141413] font-sans uppercase">
            {project.title}
          </h2>
          <p className="text-xs sm:text-sm text-[#967046] font-medium font-mono">
            {project.subtitle}
          </p>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-[#48443F] font-sans leading-relaxed font-normal">
          {project.description}
        </p>

        {/* Problem vs Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-white border border-[#E8E3D9] shadow-sm space-y-1.5">
            <span className="font-semibold text-[#B94A48] uppercase text-[10px] block tracking-wider font-mono">
              Core Problem:
            </span>
            <p className="text-[#66615A] font-sans leading-relaxed font-normal">
              {project.problem}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-[#E8E3D9] shadow-sm space-y-1.5">
            <span className="font-semibold text-[#967046] uppercase text-[10px] block tracking-wider font-mono">
              Engineering Solution:
            </span>
            <p className="text-[#66615A] font-sans leading-relaxed font-normal">
              {project.solution}
            </p>
          </div>
        </div>

        {/* EMBEDDED PU LP MILP DEMO (IF AI DIET CORNER) */}
        {isDietCorner && (
          <div className="p-5 rounded-2xl bg-white border border-[#E8E3D9] shadow-sm space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-[#E8E3D9] pb-3">
              <span className="font-semibold text-[#141413] uppercase tracking-wide">
                Interactive PuLP MILP Solver & Substitution Engine
              </span>
              <span className="text-[10px] text-[#967046] font-mono font-medium">FastAPI Solver</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-5 space-y-3">
                <span className="text-[10px] text-[#716D64] uppercase block tracking-wider">Select Macro Preset:</span>
                <div className="space-y-1.5">
                  {presets.map((preset, idx) => (
                    <button
                      key={preset.name}
                      onClick={() => setSelectedPreset(idx)}
                      className={`w-full p-2.5 rounded-lg text-left text-xs transition-all border cursor-pointer ${
                        selectedPreset === idx
                          ? 'bg-[#141413] border-[#141413] text-[#FAF8F5] font-semibold shadow-sm'
                          : 'bg-[#FAF8F5] border-[#E8E3D9] text-[#66615A] hover:border-[#967046]'
                      }`}
                    >
                      <div className="flex justify-between">
                        <span>{preset.name.split(' ')[0]}</span>
                        <span className="font-mono">{preset.protein}g P</span>
                      </div>
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleSimulateStockOut}
                  className={`w-full py-2 px-3 rounded-lg text-[11px] font-semibold transition-all border flex items-center justify-center gap-1.5 cursor-pointer ${
                    stockOutSimulated
                      ? 'bg-[#C5A059]/20 border-[#967046] text-[#967046]'
                      : 'bg-[#F3EFE9] text-[#141413] border-[#E8E3D9] hover:bg-[#E8E3D9]'
                  }`}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${stockOutSimulated ? 'animate-spin' : ''}`} />
                  <span>{stockOutSimulated ? 'Reset Paneer Stock' : 'Simulate Stock-Out: Paneer'}</span>
                </button>
              </div>

              <div className="md:col-span-7 space-y-2">
                <span className="text-[10px] text-[#716D64] uppercase block tracking-wider">Solved Gram Portions:</span>
                
                {stockOutSimulated && (
                  <div className="p-2 rounded bg-[#C5A059]/15 border border-[#C5A059]/40 text-[10px] text-[#967046] font-medium">
                    Auto-substituted "Air-Fried Organic Tofu" (155g) for Fresh Paneer.
                  </div>
                )}

                {ingredientsToDisplay.map((ing, i) => (
                  <div key={i} className="p-2.5 rounded bg-[#FAF8F5] border border-[#E8E3D9] flex justify-between text-[11px]">
                    <span className={ing.name.includes('Substituted') ? 'text-[#967046] font-semibold' : 'text-[#48443F]'}>
                      {ing.name}
                    </span>
                    <span className="text-[#141413] font-mono font-bold">{ing.grams}g</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Features List */}
        <div className="space-y-3">
          <span className="text-xs font-semibold text-[#141413] uppercase tracking-wider block">
            Full Technical Feature Set:
          </span>
          <div className="space-y-2 text-xs font-sans">
            {project.features.map((feat, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-white border border-[#E8E3D9] shadow-sm flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#967046] shrink-0 mt-0.5" />
                <span className="text-[#48443F] font-normal">{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Breakdown */}
        <div className="space-y-3">
          <span className="text-xs font-semibold text-[#141413] uppercase tracking-wider block">
            Verified Stack Tags:
          </span>
          <div className="flex flex-wrap gap-2 text-xs">
            {Object.values(project.technologies).flat().map(t => (
              <span key={t} className="px-2.5 py-1 rounded bg-[#F3EFE9] text-[#141413] border border-[#E8E3D9] text-[11px] font-medium">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Action Links */}
        <div className="pt-4 border-t border-[#E8E3D9] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-white hover:bg-[#F3EFE9] text-[#141413] border border-[#E8E3D9] hover:border-[#967046] flex items-center gap-2 font-bold transition-colors shadow-sm"
            >
              <Github className="w-4 h-4" />
              <span>GITHUB REPOSITORY</span>
            </a>

            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#141413] hover:bg-[#2C2926] text-[#FAF8F5] flex items-center gap-2 font-bold transition-colors shadow-sm"
              >
                <ExternalLink className="w-4 h-4 text-[#C5A059]" />
                <span>LIVE DEMO</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-[#716D64] hover:text-[#141413] transition-colors cursor-pointer font-medium"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
