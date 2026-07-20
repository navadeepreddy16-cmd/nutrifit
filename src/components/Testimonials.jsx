import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import GlassCard from './GlassCard';

const Testimonials = () => {
  const reviews = [
    {
      text: "NutriFit completely changed my perspective on dieting. The AI meal planner is so flexible—I can swap out meals, and it adjusts everything else automatically. Lost 12 lbs in 8 weeks!",
      name: "Sarah Jenkins",
      role: "Marketing Director",
      rating: 5,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&fit=crop&auto=format&q=80"
    },
    {
      text: "The progressive overload features in the workout planner are outstanding. It predicts exactly what weight I should lift next, helping me break through a 3-month plateau in my lifts.",
      name: "Marcus Chen",
      role: "Software Engineer",
      rating: 5,
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&fit=crop&auto=format&q=80"
    },
    {
      text: "I love the interactive AI coach! I often ask it what ingredients I can substitute when cooking, and it gives me healthy alternatives instantly. The tracking UI is also premium.",
      name: "Elena Rostova",
      role: "Crossfit Athlete",
      rating: 5,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&fit=crop&auto=format&q=80"
    }
  ];

  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reviews.length, isHovered]);

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-[#030306] relative overflow-hidden">
      {/* Background Blurs */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] rounded-full glow-spot-emerald opacity-5 pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold text-primary-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Reviews
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white">
            Endorsed by <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-emerald-300">Elite Athletes</span>
          </h2>
        </div>

        {/* Carousel container */}
        <div className="relative flex items-center justify-center min-h-[350px]">
          
          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-[-20px] md:left-[-60px] z-20 p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer hidden sm:block"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={handleNext}
            className="absolute right-[-20px] md:right-[-60px] z-20 p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer hidden sm:block"
            aria-label="Next Review"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Testimonial Active Card wrapper */}
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 20, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, scale: 0.98 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="w-full"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <GlassCard 
                className="border border-white/5 relative !p-8 md:!p-12 shadow-2xl bg-black/35 hover:scale-[1.015] transition-transform duration-300" 
                hoverEffect={false}
              >
                
                {/* Large Quote Symbol in Background */}
                <Quote className="absolute right-8 top-8 w-24 h-24 text-emerald-500/5 pointer-events-none" />

                <div className="space-y-6">
                  {/* Stars */}
                  <div className="flex gap-1.5">
                    {[...Array(reviews[index].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-emerald-400 text-emerald-400" />
                    ))}
                  </div>

                  {/* Quote text */}
                  <p className="font-sans text-gray-300 text-base md:text-xl italic leading-relaxed font-normal">
                    "{reviews[index].text}"
                  </p>

                  {/* User Profile Info */}
                  <div className="pt-6 border-t border-white/5 flex items-center gap-4">
                    <img
                      className="w-12 h-12 rounded-full border border-emerald-500/30 object-cover"
                      src={reviews[index].image}
                      alt={reviews[index].name}
                    />
                    <div>
                      <h4 className="font-display font-extrabold text-white text-sm md:text-base leading-none">
                        {reviews[index].name}
                      </h4>
                      <p className="font-sans text-xs text-gray-500 mt-1 font-semibold uppercase tracking-wider">
                        {reviews[index].role}
                      </p>
                    </div>
                  </div>
                </div>

              </GlassCard>
            </motion.div>
          </AnimatePresence>

        </div>

        {/* Carousel Dot Indicators */}
        <div className="flex justify-center gap-2.5 mt-8">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setIndex(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                idx === index ? 'bg-primary-500 w-6' : 'bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
