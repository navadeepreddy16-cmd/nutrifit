import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Brain, Dumbbell, Apple, Droplet, RefreshCw, ChevronRight } from 'lucide-react';
import GlassCard from './GlassCard';
import Button from './Button';

const AIDemoSection = () => {
  // Input fields
  const [goal, setGoal] = useState('gain'); // gain, lose, maintain
  const [weight, setWeight] = useState('75');
  const [height, setHeight] = useState('178');
  const [age, setAge] = useState('26');
  
  const [status, setStatus] = useState('input'); // input, loading, results
  const [loadingStep, setLoadingStep] = useState(0);

  // Dynamic calculated targets
  const [calculatedPlan, setCalculatedPlan] = useState(null);

  const loadingMessages = [
    "Analyzing physiological profiles & biometric ratios...",
    "Optimizing macronutrient thresholds...",
    "Compiling hypertrophy & progressive overload charts..."
  ];

  // 2s loading orchestration
  useEffect(() => {
    if (status === 'loading') {
      setLoadingStep(0);
      const timer1 = setTimeout(() => setLoadingStep(1), 600);
      const timer2 = setTimeout(() => setLoadingStep(2), 1200);
      const timer3 = setTimeout(() => {
        // Run physiological formula calculations on client side!
        const wVal = parseFloat(weight) || 70;
        const hVal = parseFloat(height) || 175;
        const aVal = parseFloat(age) || 25;

        // BMR estimation
        const bmr = 10 * wVal + 6.25 * hVal - 5 * aVal;
        const maintenanceCalories = Math.round((bmr * 1.4) / 50) * 50;
        
        let targetCalories = maintenanceCalories;
        let proteinGrams = Math.round(2.2 * wVal);
        let fatGrams = Math.round(1.0 * wVal);
        let title = "";
        let workoutSplit = "";
        let meals = [];

        if (goal === 'gain') {
          targetCalories = maintenanceCalories + 450;
          proteinGrams = Math.round(2.3 * wVal);
          fatGrams = Math.round(1.1 * wVal);
          title = "Muscle Gain Hypertrophy Blueprint";
          workoutSplit = "Push / Pull / Legs (5-Day Split)";
          meals = [
            { name: "Breakfast", detail: "4 Whole Eggs scrambled, 2 slices Whole Wheat Toast & 1 Banana" },
            { name: "Lunch", detail: "200g Chicken Breast, 1 cup Brown Rice & steamed Asparagus" },
            { name: "Dinner", detail: "220g Lean Beef steak, Baked Sweet Potato & Green Beans" }
          ];
        } else if (goal === 'lose') {
          targetCalories = maintenanceCalories - 500;
          proteinGrams = Math.round(2.4 * wVal); // keep protein high on deficit
          fatGrams = Math.round(0.8 * wVal);
          title = "Fat Loss & Conditioning Blueprint";
          workoutSplit = "Full Body HIIT & Conditioning (4-Day Split)";
          meals = [
            { name: "Breakfast", detail: "5 Egg White Omelet with Spinach, Tomato & Mushrooms" },
            { name: "Lunch", detail: "180g Turkey breast over Mixed Green Salad with Olive Oil" },
            { name: "Dinner", detail: "200g Baked Salmon fillet, Broccoli & Cauliflower mash" }
          ];
        } else {
          // Maintenance
          title = "Optimal Wellness & Recovery Blueprint";
          workoutSplit = "Upper / Lower Strength & Mobility (4-Day Split)";
          meals = [
            { name: "Breakfast", detail: "Greek Yogurt Bowl with Mixed Berries, Oats & Pumpkin Seeds" },
            { name: "Lunch", detail: "150g Seared Tuna wrap with Baby Spinach & Hummus" },
            { name: "Dinner", detail: "180g Turkey meatballs, Lentil Pasta & Marinara Sauce" }
          ];
        }

        // Compute carbs remaining
        const remainingKcal = targetCalories - (proteinGrams * 4 + fatGrams * 9);
        const carbGrams = Math.max(50, Math.round(remainingKcal / 4));
        
        // Water goal calculation
        const waterLiters = (wVal * 0.04).toFixed(1);

        setCalculatedPlan({
          title,
          calories: `${targetCalories} kcal / day`,
          protein: `${proteinGrams}g`,
          carbs: `${carbGrams}g`,
          fats: `${fatGrams}g`,
          workoutSplit,
          meals,
          waterGoal: `${waterLiters} Liters`
        });

        setStatus('results');
      }, 2000); // exactly 2 seconds loading

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [status, goal, weight, height, age]);

  const handleGenerate = (e) => {
    e.preventDefault();
    setStatus('loading');
  };

  const handleReset = () => {
    setStatus('input');
  };

  return (
    <section id="ai-demo" className="py-24 bg-[#030306] relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full glow-spot-emerald opacity-10 pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full glow-spot-mint opacity-10 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-primary-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            AI Engine
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white">
            See NutriFit AI In Action
          </h2>
          <p className="font-sans text-gray-400 text-base md:text-lg font-normal">
            Input your biological profiles to calculate metabolic pathways and training splits in real time.
          </p>
        </div>

        {/* Console Container */}
        <GlassCard className="border border-white/5 bg-black/40 overflow-hidden shadow-2xl relative min-h-[400px] flex flex-col justify-center" hoverEffect={false}>
          
          {/* AI Energy Flow: Particles gathering into the button when loading */}
          <AnimatePresence>
            {status === 'loading' && (
              <div className="absolute inset-0 pointer-events-none z-30">
                {[...Array(16)].map((_, i) => (
                  <motion.div
                    key={`gather-${i}`}
                    className="absolute w-2 h-2 rounded-full bg-primary-400"
                    style={{
                      left: `${20 + Math.random() * 60}%`,
                      top: `${20 + Math.random() * 50}%`,
                      filter: 'drop-shadow(0 0 5px #10b981)'
                    }}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{
                      left: '50%',
                      top: '75%', // approximate button center
                      scale: 0.2,
                      opacity: [0, 0.8, 0]
                    }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: "easeIn",
                      delay: Math.random() * 0.5
                    }}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          {/* AI Energy Flow: Particles shooting out when results loaded */}
          <AnimatePresence>
            {status === 'results' && (
              <div className="absolute inset-0 pointer-events-none z-30">
                {[...Array(16)].map((_, i) => (
                  <motion.div
                    key={`shoot-${i}`}
                    className="absolute w-1.5 h-1.5 rounded-full bg-primary-400"
                    style={{
                      left: '50%',
                      top: '15%', // approximate reset button / header area
                      filter: 'drop-shadow(0 0 5px #10b981)'
                    }}
                    initial={{ scale: 0.2, opacity: 1 }}
                    animate={{
                      left: `${10 + Math.random() * 80}%`,
                      top: `${30 + Math.random() * 65}%`,
                      scale: 1.2,
                      opacity: 0
                    }}
                    transition={{
                      duration: 1,
                      ease: "easeOut",
                      delay: Math.random() * 0.25
                    }}
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            
            {/* INPUT PANEL */}
            {status === 'input' && (
              <motion.div
                key="input"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="w-full space-y-8 p-4 md:p-8"
              >
                <form onSubmit={handleGenerate} className="space-y-6 max-w-3xl mx-auto">
                  
                  {/* Form Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    
                    {/* Goal Select */}
                    <div className="space-y-2">
                      <label className="text-xs text-gray-500 font-bold uppercase tracking-wider block">Goal Option</label>
                      <select
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 px-4 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 font-sans text-sm cursor-pointer"
                      >
                        <option value="gain" className="bg-[#0c0f16]">💪 Muscle Gain</option>
                        <option value="lose" className="bg-[#0c0f16]">🔥 Fat Loss</option>
                        <option value="maintain" className="bg-[#0c0f16]">⚡ Maintenance</option>
                      </select>
                    </div>

                    {/* Weight */}
                    <div className="space-y-2">
                      <label className="text-xs text-gray-500 font-bold uppercase tracking-wider block">Weight (kg)</label>
                      <input
                        type="number"
                        required
                        min="30"
                        max="200"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 font-sans text-sm"
                      />
                    </div>

                    {/* Height */}
                    <div className="space-y-2">
                      <label className="text-xs text-gray-500 font-bold uppercase tracking-wider block">Height (cm)</label>
                      <input
                        type="number"
                        required
                        min="100"
                        max="250"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 font-sans text-sm"
                      />
                    </div>

                    {/* Age */}
                    <div className="space-y-2">
                      <label className="text-xs text-gray-500 font-bold uppercase tracking-wider block">Age (years)</label>
                      <input
                        type="number"
                        required
                        min="12"
                        max="100"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 font-sans text-sm"
                      />
                    </div>

                  </div>

                  <div className="flex justify-center pt-4">
                    <Button type="submit" variant="glow" className="gap-2 px-10 py-4 font-bold rounded-2xl">
                      <Sparkles className="w-5 h-5 text-black fill-black" />
                      Generate AI Plan
                    </Button>
                  </div>

                </form>
              </motion.div>
            )}

            {/* LOADING PANEL */}
            {status === 'loading' && (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full flex flex-col items-center justify-center p-8 space-y-6 text-center"
              >
                {/* Spinner */}
                <div className="relative w-20 h-20 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-4 border-white/5 border-t-primary-500 animate-spin" />
                  <Brain className="w-8 h-8 text-primary-400 animate-pulse" />
                </div>
                
                {/* Loading status steps */}
                <div className="h-6">
                  <motion.p
                    key={loadingStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-xs md:text-sm text-gray-400 font-medium font-sans italic"
                  >
                    {loadingMessages[loadingStep]}
                  </motion.p>
                </div>
              </motion.div>
            )}

            {/* RESULTS PANEL */}
            {status === 'results' && calculatedPlan && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="w-full p-4 md:p-8 space-y-8"
              >
                {/* Result header */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-b border-white/5 pb-4">
                  <div className="text-left">
                    <span className="text-[9px] text-primary-400 font-bold uppercase tracking-widest bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/25">AI Target Generated</span>
                    <h3 className="font-display font-extrabold text-white text-lg md:text-xl mt-2">{calculatedPlan.title}</h3>
                  </div>
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-xl bg-white/5 hover:bg-white/10 text-xs text-gray-300 hover:text-white transition-all cursor-pointer font-bold select-none text-black"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Reset Form
                  </button>
                </div>

                {/* Plan Grid */}
                <div className="grid md:grid-cols-12 gap-8">
                  
                  {/* Left Column: Calories, Macros, Workout Split */}
                  <div className="md:col-span-5 space-y-6">
                    
                    {/* Calories & Water Card (Glowing edges border highlights) */}
                    <div className="p-5 rounded-2xl bg-white/5 border border-primary-500/35 shadow-[0_0_20px_rgba(16,185,129,0.15)] space-y-4 text-left relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-emerald-300" />
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider block">Daily Calories</span>
                          <span className="text-xl md:text-2xl font-display font-black text-white block mt-1">{calculatedPlan.calories}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider block">Water Goal</span>
                          <span className="text-sm font-display font-extrabold text-blue-400 block mt-1.5 flex items-center gap-1">
                            <Droplet className="w-4 h-4 fill-blue-500/10 text-blue-400" />
                            {calculatedPlan.waterGoal}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Macronutrient breakdown progress bars */}
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-4 text-left">
                      <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider">Macronutrients Split</h4>
                      
                      {/* Protein */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[11px] font-semibold text-gray-400">
                          <span>PROTEIN</span>
                          <span className="text-white font-bold">{calculatedPlan.protein}</span>
                        </div>
                        <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                          <motion.div className="bg-primary-500 h-full rounded-full w-[85%]" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} style={{ originX: 0 }} transition={{ duration: 1 }} />
                        </div>
                      </div>

                      {/* Carbs */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[11px] font-semibold text-gray-400">
                          <span>CARBOHYDRATES</span>
                          <span className="text-white font-bold">{calculatedPlan.carbs}</span>
                        </div>
                        <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                          <motion.div className="bg-emerald-400 h-full rounded-full w-[65%]" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} style={{ originX: 0 }} transition={{ duration: 1 }} />
                        </div>
                      </div>

                      {/* Fats */}
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[11px] font-semibold text-gray-400">
                          <span>DIETARY FATS</span>
                          <span className="text-white font-bold">{calculatedPlan.fats}</span>
                        </div>
                        <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                          <motion.div className="bg-emerald-300 h-full rounded-full w-[45%]" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} style={{ originX: 0 }} transition={{ duration: 1 }} />
                        </div>
                      </div>

                    </div>

                    {/* Workout Split */}
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/5 space-y-3.5 text-left">
                      <div className="flex items-center gap-2">
                        <Dumbbell className="w-5 h-5 text-primary-400" />
                        <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider">Workout Split</h4>
                      </div>
                      <span className="font-display font-extrabold text-white text-sm block">
                        {calculatedPlan.workoutSplit}
                      </span>
                    </div>

                  </div>

                  {/* Right Column: Detailed Meals List */}
                  <div className="md:col-span-7 space-y-6">
                    <div className="p-6 rounded-2xl bg-white/5 border border-primary-500/35 shadow-[0_0_20px_rgba(16,185,129,0.15)] space-y-5 text-left relative overflow-hidden h-full">
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-emerald-400" />
                      <div className="flex items-center gap-2">
                        <Apple className="w-5 h-5 text-emerald-400" />
                        <h4 className="font-display font-bold text-white text-base">Custom Meal Schedules</h4>
                      </div>

                      <div className="space-y-4 pt-2">
                        {calculatedPlan.meals.map((meal, index) => (
                          <div key={index} className="p-4 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
                            <span className="text-[10px] text-primary-400 font-bold uppercase tracking-widest block">{meal.name}</span>
                            <p className="text-xs md:text-sm text-gray-300 leading-relaxed font-sans font-medium">{meal.detail}</p>
                          </div>
                        ))}
                      </div>

                    </div>
                  </div>

                </div>
              </motion.div>
            )}

          </AnimatePresence>

        </GlassCard>

      </div>
    </section>
  );
};

export default AIDemoSection;
