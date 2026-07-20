import React from 'react';
import { Check, Flame } from 'lucide-react';
import GlassCard from './GlassCard';
import Button from './Button';

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "$19",
      period: "/month",
      desc: "Essential tracking for active individuals looking to clean up their base metrics.",
      features: [
        "Interactive calorie & hydration tracking",
        "Standard gym workout planners",
        "5 AI meal ingredient swaps/mo",
        "Apple Health & Google Fit sync"
      ],
      cta: "Start Starter Trial",
      popular: false
    },
    {
      name: "Pro",
      price: "$39",
      period: "/month",
      desc: "The gold standard for athletes aiming to accelerate body recomposition.",
      features: [
        "All Starter features included",
        "Unlimited AI meal modifications",
        "Weekly macros and volume profiling",
        "CNS readiness & recovery tracker"
      ],
      cta: "Start Pro Trial",
      popular: true
    },
    {
      name: "Elite AI",
      price: "$79",
      period: "/month",
      desc: "Hyper-personalized biometric intelligence engine for peak athletic output.",
      features: [
        "All Pro features included",
        "24/7 dedicated AI chat coaching terminal",
        "Garmin, WHOOP & Oura direct syncs",
        "Automatic load progression schedules"
      ],
      cta: "Unlock Elite Performance",
      popular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-[#030306] relative overflow-hidden">
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full glow-spot-emerald opacity-5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-primary-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Pricing Plans
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white">
            Unlock Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-emerald-300">True Potential</span>
          </h2>
          <p className="font-sans text-gray-400 text-base md:text-lg font-normal">
            Choose the tier that aligns with your athletic targets. No hidden fees. Cancel anytime.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan) => (
            <GlassCard
              key={plan.name}
              variant={plan.popular ? "green" : "dark"}
              accentBorder={plan.popular}
              className={`flex flex-col justify-between relative border ${
                plan.popular ? 'border-primary-500/40 shadow-[0_0_30px_rgba(16,185,129,0.1)]' : 'border-white/5 shadow-2xl'
              } hover:scale-[1.025] transition-transform duration-300`}
              hoverEffect={true}
            >
              {plan.popular && (
                <div className="absolute top-4 right-4 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-500 text-black text-[9px] font-black uppercase tracking-widest leading-none shadow-md">
                  <Flame className="w-3.5 h-3.5 fill-black" />
                  <span>Most Popular</span>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h4 className="font-display font-extrabold text-white text-lg uppercase tracking-wide">{plan.name}</h4>
                  <p className="font-sans text-xs text-gray-500 mt-2 font-normal leading-relaxed">{plan.desc}</p>
                </div>

                <div className="flex items-baseline gap-1 py-4 border-y border-white/5">
                  <span className="font-display font-black text-white text-4xl sm:text-5xl">{plan.price}</span>
                  <span className="font-sans text-xs text-gray-500 font-semibold">{plan.period}</span>
                </div>

                <ul className="space-y-3.5 pt-2">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex gap-2.5 items-start">
                      <div className="w-4.5 h-4.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-primary-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 text-primary-400" />
                      </div>
                      <span className="font-sans text-gray-300 text-xs md:text-sm font-medium leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <Button
                  variant={plan.popular ? "glow" : "outline"}
                  className="w-full justify-center py-3 text-xs uppercase tracking-wider font-bold"
                >
                  {plan.cta}
                </Button>
              </div>

            </GlassCard>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Pricing;
