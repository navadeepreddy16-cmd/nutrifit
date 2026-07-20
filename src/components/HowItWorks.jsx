import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, FileText, Sparkles, TrendingUp } from 'lucide-react';
import GlassCard from './GlassCard';

const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Create Account',
      description: 'Establish your credentials in seconds. Synchronize wearable metrics and health permissions instantly.',
      icon: UserPlus,
    },
    {
      number: '02',
      title: 'Complete Profile',
      description: 'Provide biometrics, caloric benchmarks, specific ingredient allergens, and physical goals.',
      icon: FileText,
    },
    {
      number: '03',
      title: 'Receive AI Plan',
      description: 'Advanced sports science models generate macro frameworks and tailored training routines.',
      icon: Sparkles,
    },
    {
      number: '04',
      title: 'Transform Your Body',
      description: 'Log metrics. Watch the AI optimize training thresholds and calorie intakes automatically.',
      icon: TrendingUp,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 relative overflow-hidden bg-[#030306]">
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full glow-spot-mint opacity-5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-bold text-primary-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Process
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white">
            The Blueprint to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-emerald-300">Your Progression</span>
          </h2>
          <p className="font-sans text-gray-400 text-lg font-normal">
            A scientifically backed feedback loop, guiding you from initialization to visible transformations.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative">
          {/* Animated Connecting Glowing Line (desktop only) */}
          <div className="hidden lg:block absolute top-[28px] left-[12%] right-[12%] h-[2px] bg-white/5 -z-10">
            <motion.div
              className="h-full bg-gradient-to-r from-primary-500 to-emerald-400 shadow-[0_0_15px_#10b981]"
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => {
              const IconComponent = step.icon;
              return (
                <motion.div
                  key={idx}
                  className="relative group text-center lg:text-left flex flex-col items-center lg:items-start space-y-4"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                >
                  {/* Icon & Badge wrapper */}
                  <div className="relative flex items-center justify-center">
                    {/* Stepper Circle */}
                    <div className="w-14 h-14 rounded-full bg-black border-2 border-white/10 flex items-center justify-center text-primary-400 shadow-md group-hover:border-primary-500 group-hover:bg-primary-500 group-hover:text-black group-hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all duration-300 z-10">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    {/* Step Number Floating Badge */}
                    <span className="absolute -top-3 -right-3 font-display font-extrabold text-[10px] text-primary-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/25">
                      {step.number}
                    </span>
                  </div>

                  {/* Text card */}
                  <GlassCard className="w-full text-center sm:text-left mt-2 !p-6 flex-grow border border-white/5" hoverEffect={true}>
                    <h3 className="font-display font-bold text-lg text-white mb-2">{step.title}</h3>
                    <p className="font-sans text-sm text-gray-400 leading-relaxed font-normal">{step.description}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
