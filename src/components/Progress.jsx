import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import GlassCard from './GlassCard';

const Counter = ({ value, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      const controls = animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (latest) => {
          setCount(Math.floor(latest));
        }
      });
      return () => controls.stop();
    }
  }, [inView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const Progress = () => {
  const stats = [
    {
      value: 100,
      suffix: 'K+',
      label: 'Happy Users',
      description: 'Athletes and fitness enthusiasts tracking metrics daily.'
    },
    {
      value: 5,
      suffix: 'M+',
      label: 'Meals Generated',
      description: 'AI-tailored recipe compositions optimized for biometrics.'
    },
    {
      value: 2,
      suffix: 'M+',
      label: 'Workouts Completed',
      description: 'Strength and conditioning volumes completed on the app.'
    },
    {
      value: 98,
      suffix: '%',
      label: 'Success Rate',
      description: 'Compliance score observed in target body goals tracking.'
    }
  ];

  return (
    <section className="py-24 bg-[#030306] relative overflow-hidden">
      {/* Background Mesh */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full glow-spot-mint opacity-[0.07] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-primary-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Impact
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white">
            Transformations in <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-emerald-300">Numbers</span>
          </h2>
          <p className="font-sans text-gray-400 text-lg font-normal">
            Real data from our active community members achieving elite milestones.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <GlassCard key={idx} className="text-center flex flex-col justify-between border border-white/5" hoverEffect={true}>
              <div>
                {/* Numeric Output */}
                <h3 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-none mb-4">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </h3>
                <h4 className="font-display font-bold text-emerald-400 text-base mb-2">
                  {stat.label}
                </h4>
              </div>
              <p className="font-sans text-xs text-gray-400 leading-relaxed font-normal mt-4 border-t border-white/5 pt-4">
                {stat.description}
              </p>
            </GlassCard>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Progress;
