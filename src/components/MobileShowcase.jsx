import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Brain, Heart, Play, CheckCircle2, ChevronRight } from 'lucide-react';
import GlassCard from './GlassCard';

const MobileShowcase = () => {
  return (
    <section className="py-24 bg-[#030306] relative overflow-hidden">
      {/* Background blurs */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full glow-spot-emerald opacity-5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-bold text-primary-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Interface
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white">
            Designed for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-emerald-300">Your Pocket</span>
          </h2>
          <p className="font-sans text-gray-400 text-lg font-normal">
            Take your AI companion anywhere. Highly intuitive trackers, routines checklists, and automated meal prep assistance.
          </p>
        </div>

        {/* Showcase Grid of 3 Phones */}
        <div className="grid md:grid-cols-3 gap-12 justify-items-center items-center">
          
          {/* Phone 1: Workout Screen */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Soft shadow */}
            <div className="absolute inset-0 bg-primary-500/5 blur-3xl -z-10 rounded-full"></div>
            
            {/* Phone Frame */}
            <motion.div
              className="w-[240px] aspect-[9/19] bg-[#0c0c12] rounded-[44px] p-3 border-4 border-white/10 shadow-2xl relative"
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
            >
              {/* Speaker Notch */}
              <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-full z-20 flex items-center justify-center">
                <div className="w-5 h-1 bg-white/10 rounded-full"></div>
              </div>

              {/* Phone Content Screen */}
              <div className="w-full h-full bg-[#05060b] rounded-[36px] overflow-hidden p-4 pt-6 flex flex-col justify-between border border-white/5 relative">
                
                {/* Header info */}
                <div className="flex justify-between items-center text-[9px] text-gray-500">
                  <span>9:41 AM</span>
                  <span className="text-primary-400 font-bold">5G</span>
                </div>

                {/* Workout routine title */}
                <div className="space-y-1.5 mt-4">
                  <span className="text-[9px] text-primary-400 font-bold uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Workout Active</span>
                  <h4 className="font-display font-extrabold text-white text-base">Push Day A</h4>
                  <p className="text-[9px] text-gray-500">Targeting chest, shoulders, triceps</p>
                </div>

                {/* Exercise Checklist Stack */}
                <div className="space-y-2.5 my-6 flex-1 overflow-y-auto pr-1">
                  
                  {/* Exercise Item 1 */}
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-primary-400">
                        <Dumbbell className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-white font-bold block">Incline DB Bench</span>
                        <span className="text-[9px] text-gray-500 block">4 sets x 8 reps • 32.5 kg</span>
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-primary-500" />
                  </div>

                  {/* Exercise Item 2 */}
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-primary-400">
                        <Dumbbell className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-white font-bold block">DB Shoulder Press</span>
                        <span className="text-[9px] text-gray-500 block">3 sets x 10 reps • 20 kg</span>
                      </div>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-primary-500" />
                  </div>

                  {/* Exercise Item 3 */}
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between opacity-60">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded bg-white/5 border border-white/10 flex items-center justify-center text-gray-400">
                        <Dumbbell className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[10px] text-white font-bold block">Lateral Raises</span>
                        <span className="text-[9px] text-gray-500 block">4 sets x 12 reps • 10 kg</span>
                      </div>
                    </div>
                    <div className="w-4 h-4 rounded-full border border-white/20"></div>
                  </div>

                </div>

                {/* Workout footer button */}
                <div className="w-full py-2 bg-primary-500 rounded-xl text-black font-display font-extrabold text-xs text-center cursor-pointer flex items-center justify-center gap-1.5 shadow-lg shadow-primary-500/20">
                  <Play className="w-3 h-3 fill-black text-black" />
                  Next Exercise
                </div>

              </div>
            </motion.div>
          </motion.div>

          {/* Phone 2: Dashboard */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute inset-0 bg-emerald-500/5 blur-3xl -z-10 rounded-full"></div>
            
            {/* Phone Frame */}
            <motion.div
              className="w-[240px] aspect-[9/19] bg-[#0c0c12] rounded-[44px] p-3 border-4 border-white/10 shadow-2xl relative"
              animate={{ y: [0, -18, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            >
              {/* Speaker Notch */}
              <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-full z-20 flex items-center justify-center">
                <div className="w-5 h-1 bg-white/10 rounded-full"></div>
              </div>

              {/* Phone Content Screen */}
              <div className="w-full h-full bg-[#05060b] rounded-[36px] overflow-hidden p-4 pt-6 flex flex-col justify-between border border-white/5 relative">
                
                <div className="flex justify-between items-center text-[9px] text-gray-500">
                  <span>9:41 AM</span>
                  <span className="text-primary-400 font-bold">5G</span>
                </div>

                {/* Dashboard stats header */}
                <div className="mt-4 space-y-3">
                  <div>
                    <span className="text-[8px] text-gray-500 uppercase tracking-widest block">Dashboard</span>
                    <h4 className="font-display font-extrabold text-white text-base">Alex Mercer</h4>
                  </div>
                  {/* Calorie ring info */}
                  <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex justify-between items-center">
                    <div>
                      <span className="text-[8px] text-gray-400 uppercase">CALORIES</span>
                      <span className="text-lg font-display font-black text-white block mt-0.5">1,840 / 2,400</span>
                      <span className="text-[8px] text-emerald-400 font-bold block mt-0.5">Deficit: 560 kcal</span>
                    </div>
                    {/* Circle progress overlay */}
                    <div className="w-10 h-10 rounded-full border-4 border-white/5 border-t-primary-500 flex items-center justify-center text-[8px] font-bold text-white">
                      76%
                    </div>
                  </div>
                </div>

                {/* Daily Macros progress */}
                <div className="space-y-2.5 my-6 flex-1">
                  <h5 className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Macros Tracking</h5>
                  
                  {/* Protein */}
                  <div>
                    <div className="flex justify-between text-[9px] text-gray-400 mb-1">
                      <span>Protein</span>
                      <span className="text-white font-bold">142g / 160g</span>
                    </div>
                    <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                      <div className="bg-primary-500 h-full rounded-full" style={{ width: '88.7%' }}></div>
                    </div>
                  </div>

                  {/* Carbohydrates */}
                  <div>
                    <div className="flex justify-between text-[9px] text-gray-400 mb-1">
                      <span>Carbs</span>
                      <span className="text-white font-bold">198g / 240g</span>
                    </div>
                    <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                      <div className="bg-emerald-400 h-full rounded-full" style={{ width: '82.5%' }}></div>
                    </div>
                  </div>

                  {/* Fats */}
                  <div>
                    <div className="flex justify-between text-[9px] text-gray-400 mb-1">
                      <span>Fats</span>
                      <span className="text-white font-bold">54g / 70g</span>
                    </div>
                    <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                      <div className="bg-emerald-300 h-full rounded-full" style={{ width: '77.1%' }}></div>
                    </div>
                  </div>
                </div>

                {/* Heart Rate sparkline overlay */}
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <Heart className="w-4 h-4 text-red-500 animate-pulse fill-red-500/10" />
                    <div>
                      <span className="text-[8px] text-gray-400 block leading-none">HEART RATE</span>
                      <span className="text-xs font-bold text-white block mt-0.5 leading-none">72 bpm</span>
                    </div>
                  </div>
                  <span className="text-[8px] text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded">RHR Optimal</span>
                </div>

              </div>
            </motion.div>
          </motion.div>

          {/* Phone 3: Meal Planner */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute inset-0 bg-primary-500/5 blur-3xl -z-10 rounded-full"></div>
            
            {/* Phone Frame */}
            <motion.div
              className="w-[240px] aspect-[9/19] bg-[#0c0c12] rounded-[44px] p-3 border-4 border-white/10 shadow-2xl relative"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
            >
              {/* Speaker Notch */}
              <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-full z-20 flex items-center justify-center">
                <div className="w-5 h-1 bg-white/10 rounded-full"></div>
              </div>

              {/* Phone Content Screen */}
              <div className="w-full h-full bg-[#05060b] rounded-[36px] overflow-hidden p-4 pt-6 flex flex-col justify-between border border-white/5 relative">
                
                <div className="flex justify-between items-center text-[9px] text-gray-500">
                  <span>9:41 AM</span>
                  <span className="text-primary-400 font-bold">5G</span>
                </div>

                {/* Meals header */}
                <div className="mt-4 space-y-1.5">
                  <span className="text-[8px] text-primary-400 font-bold uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Meal Planner</span>
                  <h4 className="font-display font-extrabold text-white text-base">Today's Nutrition</h4>
                  <p className="text-[9px] text-gray-500">Custom menus optimized for fat loss</p>
                </div>

                {/* Meals Checklist Stack */}
                <div className="space-y-2.5 my-6 flex-1 overflow-y-auto pr-1">
                  
                  {/* Breakfast */}
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-[8px] text-primary-400 font-bold uppercase tracking-wider">Breakfast • 8:00 AM</span>
                      <h5 className="text-[10px] text-white font-bold mt-0.5">Avocado Toast & Eggs</h5>
                      <span className="text-[8px] text-gray-500 block mt-0.5">420 kcal • 24g Protein</span>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-primary-500" />
                  </div>

                  {/* Lunch */}
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-[8px] text-primary-400 font-bold uppercase tracking-wider">Lunch • 1:00 PM</span>
                      <h5 className="text-[10px] text-white font-bold mt-0.5">Grilled Chicken Salad</h5>
                      <span className="text-[8px] text-gray-500 block mt-0.5">580 kcal • 48g Protein</span>
                    </div>
                    <CheckCircle2 className="w-4 h-4 text-primary-500" />
                  </div>

                  {/* Dinner */}
                  <div className="p-2.5 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between opacity-60">
                    <div>
                      <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider">Dinner • 7:30 PM</span>
                      <h5 className="text-[10px] text-white font-bold mt-0.5">Pan Seared Salmon</h5>
                      <span className="text-[8px] text-gray-500 block mt-0.5">620 kcal • 42g Protein</span>
                    </div>
                    <div className="w-4 h-4 rounded-full border border-white/20"></div>
                  </div>

                </div>

                {/* AI Coach Suggestion bubble */}
                <div className="p-2.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20 text-[9px] text-gray-300 flex items-center justify-between cursor-pointer hover:bg-emerald-500/10 transition-colors">
                  <div className="flex items-center gap-1.5">
                    <Brain className="w-3.5 h-3.5 text-primary-400" />
                    <span>AI Ingredient Substitutions</span>
                  </div>
                  <ChevronRight className="w-3 h-3 text-gray-400" />
                </div>

              </div>
            </motion.div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default MobileShowcase;
