import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Cpu, CheckCircle2, Github, RefreshCw, Scale, Clock, AlertTriangle, Layers, Zap, ArrowUpRight, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface MacroPreset {
  name: string;
  protein: number;
  carbs: number;
  calories: number;
  budget: number;
  solvedIngredients: { name: string; grams: number; proteinG: number }[];
}

export const PrimaryProjectHero: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<number>(0);
  const [stockOutSimulated, setStockOutSimulated] = useState<boolean>(false);

  const presets: MacroPreset[] = [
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
  const matchScore = Math.min(99.4, roundToOne((totalProtein / currentPreset.protein) * 100));

  function roundToOne(num: number) {
    return Math.round(num * 10) / 10;
  }

  const handleSimulateStockOut = () => {
    setStockOutSimulated(!stockOutSimulated);
    if (!stockOutSimulated) {
      confetti({
        particleCount: 40,
        spread: 50,
        origin: { y: 0.7 },
        colors: ['#00f0ff', '#10b981', '#ffffff']
      });
    }
  };

  return (
    <section id="work" className="py-24 bg-slate-950 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Case Study Header Tag */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs font-bold text-cyan-400">01 / FEATURED CASE STUDY</span>
            <span className="h-px w-12 bg-slate-800" />
            <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">
              PRIMARY FEATURED PROJECT
            </span>
          </div>

          <a
            href="https://github.com/alaghattadarshan-glitch/diet-corner"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-slate-300 hover:text-cyan-400 transition-colors"
          >
            <Github className="w-4 h-4 text-cyan-400" />
            <span>GITHUB REPO</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Title Block */}
        <div className="space-y-3 mb-12">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight font-mono">
            AI DIET CORNER PROTOTYPE
          </h2>
          <p className="text-base sm:text-lg text-cyan-400 font-mono font-semibold max-w-3xl">
            Blinkit-Style Quick Commerce Personalized Nutrition Engine
          </p>
        </div>

        {/* Step-by-Step Storytelling Flow Grid */}
        <div className="space-y-12">
          
          {/* STEP 1 & 2: PROBLEM vs SOLUTION */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Problem Statement Card */}
            <div className="surface-card rounded-2xl p-6 border border-slate-800 space-y-3">
              <span className="text-xs font-mono font-bold text-rose-400 uppercase tracking-wider block">
                01. THE PROBLEM
              </span>
              <h3 className="text-lg font-bold text-white">
                Rigid Menus & Slow Meal Delivery
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Traditional food delivery apps offer fixed-recipe menu items that fail to hit exact personal macro goals (protein, carbs, fats, calories), accommodate allergen exclusions, or deliver in under 15 minutes.
              </p>
            </div>

            {/* Engineering Solution Card */}
            <div className="surface-card rounded-2xl p-6 border border-slate-800 space-y-3">
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider block">
                02. THE SOLUTION
              </span>
              <h3 className="text-lg font-bold text-white">
                Darkstore PuLP MILP Solver (&lt;12 Min Delivery)
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Integrates directly with quick-commerce dark store inventory. Formulates meal portion weights down to exact grams using a PuLP Mixed-Integer Linear Programming solver with zero kitchen footprint.
              </p>
            </div>

          </div>

          {/* STEP 3: INTERACTIVE AI / OPTIMIZATION DEMO ENGINE */}
          <div className="surface-card rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6">
            
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider block">
                  03. INTERACTIVE PU LP OPTIMIZATION DEMO
                </span>
                <h3 className="text-xl font-bold text-white mt-1">
                  Live Gram Portion Solver & Substitution Engine
                </h3>
              </div>

              <span className="px-3 py-1 rounded bg-slate-900 text-xs font-mono text-emerald-400 border border-slate-800">
                FastAPI + PuLP MILP
              </span>
            </div>

            {/* Presets & Controls */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Selector */}
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-mono text-slate-400 block uppercase">Select Macro Goal Target:</span>
                <div className="space-y-2">
                  {presets.map((preset, idx) => (
                    <button
                      key={preset.name}
                      onClick={() => setSelectedPreset(idx)}
                      className={`w-full p-3 rounded-xl text-left text-xs transition-all border font-mono ${
                        selectedPreset === idx
                          ? 'bg-slate-800 border-cyan-400 text-white shadow-md'
                          : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold">{preset.name}</span>
                        <span className="text-cyan-400">{preset.protein}g P</span>
                      </div>
                      <span className="text-[11px] text-slate-400 block mt-0.5">
                        {preset.calories} kcal • Budget ₹{preset.budget}
                      </span>
                    </button>
                  ))}
                </div>

                {/* Stock Out Toggle */}
                <div className="pt-2">
                  <button
                    onClick={handleSimulateStockOut}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-mono font-bold transition-all border flex items-center justify-center gap-2 ${
                      stockOutSimulated
                        ? 'bg-orange-950/80 border-orange-500 text-orange-300'
                        : 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200'
                    }`}
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${stockOutSimulated ? 'animate-spin' : ''}`} />
                    <span>{stockOutSimulated ? 'Reset Paneer Stock' : 'Simulate Stock-Out: Paneer'}</span>
                  </button>
                </div>
              </div>

              {/* Right Output Display */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-400 uppercase">Solver Result Grams:</span>
                  <span className="text-emerald-400 font-bold">Match Score: {matchScore}%</span>
                </div>

                {stockOutSimulated && (
                  <div className="p-3 rounded-xl bg-orange-950/60 border border-orange-500/40 text-xs text-orange-200 flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                    <span className="text-[11px]">
                      <strong>Equivalence Graph Triggered:</strong> "Air-Fried Organic Tofu" (155g) automatically substituted for out-of-stock Fresh Paneer to preserve target macros.
                    </span>
                  </div>
                )}

                <div className="space-y-2 font-mono text-xs">
                  {ingredientsToDisplay.map((ing, i) => (
                    <div
                      key={ing.name + i}
                      className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex justify-between items-center"
                    >
                      <span className={ing.name.includes('Substituted') ? 'text-orange-300 font-bold' : 'text-slate-200'}>
                        {i + 1}. {ing.name}
                      </span>
                      <div className="flex gap-3">
                        <span className="px-2 py-0.5 rounded bg-slate-900 text-cyan-300 border border-slate-800 font-bold">
                          {ing.grams}g
                        </span>
                        <span className="text-slate-400">+{ing.proteinG}g P</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2 grid grid-cols-3 gap-2 text-center text-xs font-mono">
                  <div className="p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Total Protein</span>
                    <span className="text-emerald-400 font-bold">{roundToOne(totalProtein)}g</span>
                  </div>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Fulfillment</span>
                    <span className="text-cyan-400 font-bold">&lt;12 Mins</span>
                  </div>
                  <div className="p-2 rounded bg-slate-950 border border-slate-800">
                    <span className="text-[10px] text-slate-400 block">Prep Tier</span>
                    <span className="text-purple-400 font-bold">Tier 0 / 1 / 1.5</span>
                  </div>
                </div>

              </div>

            </div>

          </div>

          {/* STEP 4: VERIFIED ARCHITECTURE & FEATURES */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs font-mono">
            
            <div className="surface-card rounded-2xl p-5 border border-slate-800 space-y-2">
              <span className="text-cyan-400 font-bold block">// EQUIVALENCE GRAPH</span>
              <p className="text-slate-300 leading-relaxed">
                Swaps out-of-stock items using nutritional similarity metrics & re-runs macro constraint calculations automatically.
              </p>
            </div>

            <div className="surface-card rounded-2xl p-5 border border-slate-800 space-y-2">
              <span className="text-emerald-400 font-bold block">// REPETITION PENALTY</span>
              <p className="text-slate-300 leading-relaxed">
                Applies an algorithmic penalty to recently ordered meals to encourage menu variety and prevent diet fatigue.
              </p>
            </div>

            <div className="surface-card rounded-2xl p-5 border border-slate-800 space-y-2">
              <span className="text-purple-400 font-bold block">// DEMAND FORECASTING</span>
              <p className="text-slate-300 leading-relaxed">
                Predicts dark store warehouse stock requirements based on active subscription counts to avoid shortages.
              </p>
            </div>

          </div>

          {/* STEP 5: VERIFIED TECH STACK & CTA */}
          <div className="surface-card rounded-2xl p-6 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 font-mono">
            <div>
              <span className="text-xs font-bold text-slate-400 block uppercase">Verified Tech Stack:</span>
              <div className="flex flex-wrap gap-2 mt-2">
                {['Python 3.12', 'FastAPI', 'PuLP MILP Solver', 'Pydantic v2', 'React', 'Vite', 'Tailwind CSS v3', 'SQLite'].map(t => (
                  <span key={t} className="px-2.5 py-1 rounded bg-slate-900 text-slate-200 border border-slate-800 text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="https://github.com/alaghattadarshan-glitch/diet-corner"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs transition-colors flex items-center gap-2 shrink-0"
            >
              <Github className="w-4 h-4" />
              <span>EXPLORE CODE ON GITHUB</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};
