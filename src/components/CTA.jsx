import React from 'react';
import { Sparkles, Play, ArrowRight } from 'lucide-react';
import Button from './Button';
import GlassCard from './GlassCard';

const CTA = () => {
  return (
    <section className="py-24 bg-[#030306] relative overflow-hidden">
      {/* Background glow overlay */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-[100px] pointer-events-none animate-pulse-slow"></div>
      </div>
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Glowing Box Panel */}
        <GlassCard className="text-center border border-emerald-500/25 relative overflow-hidden bg-black/40 !p-12 md:!p-20 flex flex-col items-center space-y-8" hoverEffect={false}>
          
          {/* Subtle moving particles in CTA box */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary-500 to-transparent shadow-[0_0_10px_#10b981]" />

          {/* Sparkles Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-primary-400 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-primary-400" />
            <span>Limited Free Memberships Open</span>
          </div>

          {/* Headline */}
          <h2 className="font-display font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-none max-w-3xl">
            Your Strongest Version <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-emerald-300">Starts Today.</span>
          </h2>

          {/* Supporting Text */}
          <p className="font-sans text-gray-400 text-base md:text-lg max-w-xl leading-relaxed font-normal">
            Take command of your metabolism, lift load thresholds, and nutrition plans. Unlock your elite dashboard in under 2 minutes.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto pt-4">
            <Button variant="glow" className="gap-2 group">
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" className="gap-2">
              <Play className="w-4 h-4 fill-white text-white" />
              Watch Demo
            </Button>
          </div>

        </GlassCard>

      </div>
    </section>
  );
};

export default CTA;
