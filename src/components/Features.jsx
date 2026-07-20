import React, { useState } from 'react';
import {
  Brain,
  Dumbbell,
  Calculator,
  Flame,
  Droplet,
  TrendingUp,
  Sparkles,
  Utensils,
  Plus,
  Minus
} from 'lucide-react';
import GlassCard from './GlassCard';

const Features = () => {
  // BMI States
  const [weight, setWeight] = useState(72);
  const [height, setHeight] = useState(178);
  // Water Tracker State
  const [water, setWater] = useState(1500);
  const waterTarget = 3000;

  // BMI calculations
  const heightInMeters = height / 100;
  const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1);

  const getBmiCategory = (val) => {
    const num = parseFloat(val);
    if (num < 18.5) return { label: 'Underweight', color: 'text-blue-400' };
    if (num < 25) return { label: 'Normal weight', color: 'text-emerald-400' };
    if (num < 30) return { label: 'Overweight', color: 'text-orange-400' };
    return { label: 'Obese', color: 'text-red-400' };
  };

  const bmiCategory = getBmiCategory(bmi);

  return (
    <section id="features" className="py-24 bg-[#030306] relative">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-0 -translate-x-1/2 w-[400px] h-[400px] rounded-full glow-spot-emerald opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-bold text-primary-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Features
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white">
            Designed for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-emerald-300">Peak Performance</span>
          </h2>
          <p className="font-sans text-gray-400 text-lg font-normal">
            No placeholders. Experience functional, sports-science backed widgets built directly into our ecosystem.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* AI Diet Planner */}
          <GlassCard className="flex flex-col justify-between" accentBorder={true}>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-primary-400">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-white">AI Diet Planner</h3>
              <p className="font-sans text-sm text-gray-400 leading-relaxed font-normal">
                Generate micro-nutrient blueprints. The algorithm continuously adapts macro profiles based on daily performance reviews and target body composition shifts.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex gap-2">
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 font-semibold">Macro Profiling</span>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 font-semibold">Recipes</span>
            </div>
          </GlassCard>

          {/* AI Workout Generator */}
          <GlassCard className="flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-primary-400">
                <Dumbbell className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-white">AI Workout Generator</h3>
              <p className="font-sans text-sm text-gray-400 leading-relaxed font-normal">
                Receive customized workouts. Tailors reps, rest periods, and sets to your fitness levels, adjusting for home, gym, or hotel equipment setups.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex gap-2">
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 font-semibold">Custom Volume</span>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 font-semibold">Gym & Home</span>
            </div>
          </GlassCard>

          {/* BMI Calculator (Interactive) */}
          <GlassCard className="flex flex-col justify-between border border-emerald-500/25 shadow-lg bg-black/40" hoverEffect={false}>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-primary-400">
                  <Calculator className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold text-primary-400 bg-emerald-500/10 px-2 py-0.5 rounded-md uppercase border border-emerald-500/25">Interactive</span>
              </div>
              <h3 className="font-display font-bold text-xl text-white">Interactive BMI Widget</h3>
              
              {/* BMI Widget Body */}
              <div className="bg-black/60 p-4 rounded-xl space-y-4 border border-white/5 shadow-inner">
                {/* Weight slider */}
                <div>
                  <div className="flex justify-between text-xs font-semibold text-gray-400 mb-1">
                    <span>Weight</span>
                    <span className="text-white font-bold">{weight} kg</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setWeight(Math.max(30, weight - 1))} className="p-1 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-white cursor-pointer transition-colors">
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="range"
                      min="35"
                      max="150"
                      value={weight}
                      onChange={(e) => setWeight(parseInt(e.target.value))}
                      className="w-full accent-primary-500 h-1 rounded-lg cursor-pointer bg-white/10"
                    />
                    <button onClick={() => setWeight(Math.min(180, weight + 1))} className="p-1 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-white cursor-pointer transition-colors">
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Height slider */}
                <div>
                  <div className="flex justify-between text-xs font-semibold text-gray-400 mb-1">
                    <span>Height</span>
                    <span className="text-white font-bold">{height} cm</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => setHeight(Math.max(100, height - 1))} className="p-1 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-white cursor-pointer transition-colors">
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="range"
                      min="120"
                      max="220"
                      value={height}
                      onChange={(e) => setHeight(parseInt(e.target.value))}
                      className="w-full accent-primary-500 h-1 rounded-lg cursor-pointer bg-white/10"
                    />
                    <button onClick={() => setHeight(Math.min(230, height + 1))} className="p-1 rounded bg-white/5 hover:bg-white/10 border border-white/10 text-white cursor-pointer transition-colors">
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Output metrics */}
                <div className="pt-3.5 flex items-center justify-between border-t border-white/5">
                  <div>
                    <p className="text-[9px] font-bold text-gray-500 uppercase leading-none">Your BMI</p>
                    <p className="font-display text-2xl font-extrabold text-white mt-1.5">{bmi}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] font-bold text-gray-500 uppercase leading-none">Classification</p>
                    <p className={`font-semibold text-sm mt-1.5 ${bmiCategory.color}`}>{bmiCategory.label}</p>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Calorie Tracker */}
          <GlassCard className="flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-primary-400">
                <Flame className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-white">Calorie Tracker</h3>
              <p className="font-sans text-sm text-gray-400 leading-relaxed font-normal">
                Log daily energy. Visualizes dynamic deficits or surpluses, mapping caloric targets against weekly average weight shifts.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex gap-2">
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 font-semibold">TDEE Tracking</span>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 font-semibold">Calorie Deficit</span>
            </div>
          </GlassCard>

          {/* Water Tracker (Interactive) */}
          <GlassCard className="flex flex-col justify-between border border-emerald-500/25 shadow-lg bg-black/40" hoverEffect={false}>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-primary-400">
                  <Droplet className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-bold text-primary-400 bg-emerald-500/10 px-2 py-0.5 rounded-md uppercase border border-emerald-500/25">Interactive</span>
              </div>
              <h3 className="font-display font-bold text-xl text-white">Interactive Water Tracker</h3>
              
              {/* Water Tracker Widget Body */}
              <div className="bg-black/60 p-4 rounded-xl flex items-center justify-between border border-white/5 shadow-inner">
                <div className="space-y-1">
                  <p className="text-[9px] font-bold text-gray-500 uppercase leading-none">Logged Today</p>
                  <p className="font-display text-2xl font-extrabold text-white mt-1.5">{water} ml</p>
                  <p className="text-[11px] text-gray-400 font-sans mt-0.5">Target: {waterTarget} ml</p>
                </div>

                <div className="flex flex-col items-center gap-2">
                  <div className="flex gap-2">
                    <button
                      onClick={() => setWater(Math.max(0, water - 250))}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 cursor-pointer text-white transition-colors"
                      title="Subtract 250ml"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setWater(water + 250)}
                      className="p-1.5 rounded-lg bg-primary-500 hover:bg-primary-600 border border-primary-500 cursor-pointer text-black transition-colors"
                      title="Add 250ml"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-[10px] font-bold text-primary-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                    {Math.min(100, Math.round((water / waterTarget) * 100))}% complete
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex gap-2">
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 font-semibold">Volume Presets</span>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 font-semibold">Reminders</span>
            </div>
          </GlassCard>

          {/* Progress Analytics */}
          <GlassCard className="flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-primary-400">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-white">Progress Analytics</h3>
              <p className="font-sans text-sm text-gray-400 leading-relaxed font-normal">
                Analyze metabolic trends. Generate interactive reports mapping muscle mass ratios, hydration averages, and cardiovascular progress benchmarks.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex gap-2">
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 font-semibold">Metabolic Trends</span>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 font-semibold">Visual Reports</span>
            </div>
          </GlassCard>

          {/* AI Fitness Coach */}
          <GlassCard className="flex flex-col justify-between" accentBorder={true}>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-primary-400">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-white">24/7 AI Fitness Coach</h3>
              <p className="font-sans text-sm text-gray-400 leading-relaxed font-normal">
                Interact with our Sports-Science-trained coach. Instantly substitute exercises, explain recovery protocols, or adjust your macro guidelines dynamically.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex gap-2">
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 font-semibold">Voice Support</span>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 font-semibold">24/7 Response</span>
            </div>
          </GlassCard>

          {/* Smart Meal Planner */}
          <GlassCard className="flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-primary-400">
                <Utensils className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-white">Smart Meal Planner</h3>
              <p className="font-sans text-sm text-gray-400 leading-relaxed font-normal">
                Organize meal structures in line with your metabolic targets. Generates weekly grocery checklists and handles ingredient substitutions.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/5 flex gap-2">
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 font-semibold">Substitutes</span>
              <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 font-semibold">Groceries list</span>
            </div>
          </GlassCard>

        </div>
      </div>
    </section>
  );
};

export default Features;
