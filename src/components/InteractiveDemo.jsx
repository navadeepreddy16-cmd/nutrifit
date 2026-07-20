import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Flame, Dumbbell, Droplet, Brain, ArrowUpRight, Award } from 'lucide-react';
import GlassCard from './GlassCard';

// Typewriter component for AI coach dialog inside mockup
const Typewriter = ({ text, delay = 35 }) => {
  const [currentText, setCurrentText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // Reset when text changes
    setCurrentText('');
    setIndex(0);
  }, [text]);

  useEffect(() => {
    if (index < text.length) {
      const timer = setTimeout(() => {
        setCurrentText((prev) => prev + text[index]);
        setIndex((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [index, text, delay]);

  return (
    <span>
      {currentText}
      {index < text.length && (
        <span className="animate-pulse text-primary-400 font-bold ml-0.5">|</span>
      )}
    </span>
  );
};

const InteractiveDemo = () => {
  const [aiText, setAiText] = useState(
    "Recovery scores indicate high CNS readiness today. Increase squats load by 2.5% and drink 300ml water pre-workout."
  );

  useEffect(() => {
    const texts = [
      "Recovery scores indicate high CNS readiness today. Increase squats load by 2.5% and drink 300ml water pre-workout.",
      "Cardio compliance is optimal. Based on hydration trends, take an extra 250ml water to sustain target VO2 levels.",
      "Macro profile balanced. Leucine thresholds met. Swap chicken with salmon for high omega-3 profiling tonight."
    ];
    let idx = 0;
    const interval = setInterval(() => {
      idx = (idx + 1) % texts.length;
      setAiText(texts[idx]);
    }, 12000); // cycle recommendations

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="demo" className="py-24 bg-[#030306] relative overflow-hidden">
      {/* Decorative backdrop glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full glow-spot-emerald opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-primary-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Preview
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white">
            The Dashboard of <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-emerald-300">Elite Performance</span>
          </h2>
          <p className="font-sans text-gray-400 text-lg font-normal">
            Take a glance at our desktop and mobile dashboards. Real-time calorie syncing, weight analytics, and AI recommendations.
          </p>
        </div>

        {/* Laptop & Mobile Stack Mockup Container */}
        <div className="relative w-full max-w-5xl mx-auto flex flex-col items-center">
          
          {/* 1. Realistic Laptop Frame mockup */}
          <div className="w-full bg-[#0d151d] rounded-2xl p-4 md:p-6 border border-white/10 shadow-2xl relative">
            
            {/* Screen Inner Frame */}
            <div className="bg-[#05060b] rounded-xl overflow-hidden border border-white/5 relative aspect-video flex">
              
              {/* Sidebar Desktop */}
              <div className="w-1/4 bg-[#0a0f18] border-r border-white/5 p-4 hidden md:flex flex-col justify-between select-none">
                <div className="space-y-6">
                  {/* Brand logo in sidebar */}
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded bg-primary-500 flex items-center justify-center text-black">
                      <Brain className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-display font-extrabold text-white text-xs">NutriFit Desktop</span>
                  </div>
                  {/* Menu links */}
                  <div className="space-y-2">
                    {['Overview', 'Workout Plan', 'Meal Planner', 'Progress Chart', 'AI Coach'].map((menu, i) => (
                      <div
                        key={menu}
                        className={`text-[11px] font-sans font-semibold py-2 px-3 rounded-lg cursor-pointer ${
                          i === 0 ? 'bg-primary-500/10 text-primary-400 border border-primary-500/20' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        {menu}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-[10px] text-gray-500 font-sans">
                  Version 4.2.0 (Stable)
                </div>
              </div>

              {/* Main Panel Content */}
              <div className="flex-1 p-4 md:p-6 space-y-4 overflow-y-auto">
                {/* Dashboard top row */}
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-display font-extrabold text-white text-sm md:text-lg">Overview</h3>
                    <p className="text-[10px] text-gray-500">Welcome back, Alex. Your recovery is optimal.</p>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-bold">
                    SYNCD: Fitbit Sense 2
                  </span>
                </div>

                {/* Grid stats */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {/* Calorie Progress */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>CALORIES</span>
                      <Flame className="w-4 h-4 text-orange-400 animate-pulse" />
                    </div>
                    <div>
                      <span className="text-xl md:text-2xl font-display font-black text-white">1,840</span>
                      <span className="text-[10px] text-gray-500 block">/ 2,400 kcal budget</span>
                    </div>
                    <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                      <motion.div 
                        className="bg-primary-500 h-full rounded-full w-[76.6%]" 
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        style={{ originX: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                      />
                    </div>
                  </div>

                  {/* Protein */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-2">
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>PROTEIN INTAKE</span>
                      <Award className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <span className="text-xl md:text-2xl font-display font-black text-white">142g</span>
                      <span className="text-[10px] text-gray-500 block">Target: 160g</span>
                    </div>
                    <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                      <motion.div 
                        className="bg-emerald-400 h-full rounded-full w-[88.7%]" 
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        style={{ originX: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                      />
                    </div>
                  </div>

                  {/* Weight Progress SVG Graph with draw trigger */}
                  <div className="p-4 rounded-xl bg-white/5 border border-white/5 col-span-2 md:col-span-1 space-y-2 flex flex-col justify-between">
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>WEIGHT CHART</span>
                      <span className="text-[10px] text-emerald-400 flex items-center font-bold">
                        -4.2 kg <ArrowUpRight className="w-3 h-3 rotate-90" />
                      </span>
                    </div>
                    {/* SVG Sparkline */}
                    <div className="h-10 w-full relative">
                      <svg className="w-full h-full" viewBox="0 0 100 30" preserveAspectRatio="none">
                        <defs>
                          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <motion.path 
                          d="M 0 5 Q 20 8 40 18 T 80 10 T 100 25" 
                          fill="none" 
                          stroke="#10b981" 
                          strokeWidth="1.5" 
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          whileInView={{ pathLength: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.8, ease: 'easeOut' }}
                        />
                        <path d="M 0 5 Q 20 8 40 18 T 80 10 T 100 25 L 100 30 L 0 30 Z" fill="url(#chartGrad)" className="opacity-45" />
                      </svg>
                    </div>
                    <div className="flex justify-between text-[8px] text-gray-500">
                      <span>Wk 1</span>
                      <span>Wk 2</span>
                      <span>Wk 3</span>
                      <span>Current</span>
                    </div>
                  </div>
                </div>

                {/* Workout summary and AI recommendation with Typewriter */}
                <div className="grid md:grid-cols-2 gap-4">
                  
                  {/* Workout panel */}
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                    <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-2.5">Workout Schedule</h4>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-primary-400">
                        <Dumbbell className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">Hypertrophy Legs & Core</span>
                        <span className="text-[10px] text-gray-500 block mt-0.5">5 exercises • 45 mins active</span>
                      </div>
                    </div>
                  </div>

                  {/* AI recommendations (typewriter active) */}
                  <div className="bg-white/5 p-4 rounded-xl border border-white/5 min-h-[90px]">
                    <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider mb-2.5">AI Insights</h4>
                    <p className="text-[11px] text-gray-400 leading-normal font-sans font-medium">
                      "<Typewriter text={aiText} />"
                    </p>
                  </div>

                </div>

              </div>

            </div>

            {/* Laptop Base Stand frame */}
            <div className="absolute bottom-[-10px] left-[15%] right-[15%] h-2.5 bg-[#17232e] rounded-b-xl border border-white/10 shadow-lg"></div>

          </div>

          {/* 2. Realistic Smartphone Mockup overlay (overlapping bottom-right corner) */}
          <motion.div
            className="absolute bottom-[-40px] right-4 md:right-[-20px] z-30 w-[180px] md:w-[220px] bg-[#0d151d] rounded-[32px] p-2.5 border border-white/15 shadow-2xl"
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: -40 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Phone screen inner content */}
            <div className="bg-[#05060b] rounded-[24px] overflow-hidden aspect-[9/19.5] border border-white/5 flex flex-col justify-between p-3.5 relative">
              
              {/* Speaker notch */}
              <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-14 h-3 bg-black rounded-full z-20 flex items-center justify-center">
                <div className="w-5 h-1 bg-white/20 rounded-full"></div>
              </div>

              {/* Top info */}
              <div className="flex justify-between items-center text-[8px] text-gray-500 mt-2">
                <span>9:41 AM</span>
                <span className="text-emerald-400 font-bold">5G • AI Online</span>
              </div>

              {/* Water logging widget */}
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 space-y-1.5 mt-4">
                <div className="flex justify-between text-[9px] text-gray-400">
                  <span>WATER LOG</span>
                  <Droplet className="w-3 h-3 text-blue-400 animate-bounce" />
                </div>
                <div>
                  <span className="text-sm font-display font-black text-white">2,250 ml</span>
                  <span className="text-[8px] text-gray-500 block">Goal: 3,000 ml</span>
                </div>
                <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                  <motion.div 
                    className="bg-blue-400 h-full rounded-full w-[75%]" 
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    style={{ originX: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                  />
                </div>
              </div>

              {/* Coach Chat message bubble */}
              <div className="bg-emerald-500/5 p-3 rounded-xl border border-emerald-500/20 space-y-2 my-4">
                <div className="flex items-center gap-1.5">
                  <div className="w-5 h-5 rounded-full bg-primary-500 flex items-center justify-center text-black">
                    <Brain className="w-3 h-3" />
                  </div>
                  <span className="text-[9px] font-bold text-primary-400">AI Coach</span>
                </div>
                <p className="text-[10px] text-gray-300 leading-normal font-sans font-medium">
                  "Based on steps, substitute your scheduled protein shake with 200g Greek yogurt to preserve leucine thresholds."
                </p>
              </div>

              {/* Bottom Nav Mockup */}
              <div className="flex justify-between items-center border-t border-white/5 pt-2 text-[9px] text-gray-400 select-none">
                <span className="text-primary-400">Home</span>
                <span>Workouts</span>
                <span>Meals</span>
                <span>Coach</span>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default InteractiveDemo;
