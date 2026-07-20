import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useInView, animate } from 'framer-motion';
import { ArrowRight, Star, Heart, Activity, Calculator, Droplet, Flame } from 'lucide-react';
import gsap from 'gsap';
import Button from './Button';
import GlassCard from './GlassCard';

// Count-up helper
const Counter = ({ value, suffix = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      const controls = animate(0, value, {
        duration: 2.5,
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

const Hero = () => {
  // Parallax mouse variables
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const springY = useSpring(mouseY, { damping: 50, stiffness: 400 });

  // Dashboard dynamic states
  const [calories, setCalories] = useState(482);
  const [heartRate, setHeartRate] = useState(146);
  const [waterAmount, setWaterAmount] = useState(0);

  useEffect(() => {
    // GSAP battle ropes wave morphing
    gsap.to("#rope-trail-1", {
      attr: { d: "M 20 41 Q 37 17 53 59 T 85 45" },
      duration: 1.4,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut"
    });

    gsap.to("#rope-trail-2", {
      attr: { d: "M 25 51 Q 33 77 64 29 T 90 55" },
      duration: 1.6,
      yoyo: true,
      repeat: -1,
      ease: "sine.inOut"
    });

    // GSAP timeline orchestrating flying energy particles to floating dashboard cards
    const beamTl = gsap.timeline({ repeat: -1 });

    beamTl.fromTo(".beam-particle-1", { x: 0, y: 0, opacity: 0 }, { x: -160, y: -180, opacity: 1, duration: 1.4, ease: "power1.in" })
      .to(".card-glow-1", { scale: 1.05, duration: 0.15, yoyo: true, repeat: 1 })
      .set(".beam-particle-1", { opacity: 0 })

      .fromTo(".beam-particle-2", { x: 0, y: 0, opacity: 0 }, { x: 160, y: -140, opacity: 1, duration: 1.4, ease: "power1.in" }, "-=0.6")
      .to(".card-glow-2", { scale: 1.05, duration: 0.15, yoyo: true, repeat: 1 })
      .set(".beam-particle-2", { opacity: 0 })

      .fromTo(".beam-particle-3", { x: 0, y: 0, opacity: 0 }, { x: -180, y: 120, opacity: 1, duration: 1.4, ease: "power1.in" }, "-=0.6")
      .to(".card-glow-3", { scale: 1.05, duration: 0.15, yoyo: true, repeat: 1 })
      .set(".beam-particle-3", { opacity: 0 })

      .fromTo(".beam-particle-4", { x: 0, y: 0, opacity: 0 }, { x: 170, y: 160, opacity: 1, duration: 1.4, ease: "power1.in" }, "-=0.6")
      .to(".card-glow-4", { scale: 1.05, duration: 0.15, yoyo: true, repeat: 1 })
      .set(".beam-particle-4", { opacity: 0 })

      .fromTo(".beam-particle-5", { x: 0, y: 0, opacity: 0 }, { x: -60, y: 220, opacity: 1, duration: 1.4, ease: "power1.in" }, "-=0.6")
      .to(".card-glow-5", { scale: 1.05, duration: 0.15, yoyo: true, repeat: 1 })
      .set(".beam-particle-5", { opacity: 0 });

    // Increment calories slowly
    const calTimer = setInterval(() => {
      setCalories((prev) => prev + (Math.random() > 0.65 ? 1 : 0));
    }, 2500);

    // Fluctuating heart rate
    const hrTimer = setInterval(() => {
      setHeartRate((prev) => {
        const change = Math.random() > 0.5 ? 1 : -1;
        const next = prev + change;
        return next < 142 ? 142 : next > 149 ? 149 : next;
      });
    }, 1500);

    // Hydration progress fill
    const waterTimer = setTimeout(() => {
      setWaterAmount(1750);
    }, 500);

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const width = window.innerWidth;
      const height = window.innerHeight;
      const x = (clientX - width / 2) / 30;
      const y = (clientY - height / 2) / 30;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      beamTl.kill();
      clearInterval(calTimer);
      clearInterval(hrTimer);
      clearTimeout(waterTimer);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#030306]">
      {/* Background Blurs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full glow-spot-emerald pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[600px] h-[600px] rounded-full glow-spot-mint pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text Content */}
          <motion.div
            className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left space-y-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Trust Badge */}
            <motion.div
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-primary-400 text-xs font-semibold backdrop-blur-md shadow-inner animate-float"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400" />
                ))}
              </div>
              <span className="text-gray-300">Trusted by 100,000+ users</span>
            </motion.div>

            {/* Headline */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.08]">
              Transform Your Body <br />
              With <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-emerald-500 to-emerald-300 animate-gradient-text">Elite AI Intelligence</span>
            </h1>

            {/* Description */}
            <p className="font-sans text-gray-400 text-lg md:text-xl max-w-xl leading-relaxed font-normal">
              Unlock a hyper-personalized ecosystem. Interactive workout configurations, precise calorie targets, and automated nutrient profiling designed to compete at the highest level.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button href="#ai-demo" variant="glow" className="gap-2 group !px-8 relative overflow-hidden">
                Start Your Fitness Journey
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button href="#demo" variant="outline" className="gap-2">
                Explore Features
              </Button>
            </div>

            {/* Social Proof + Scrolling Stats Section */}
            <div className="pt-6 flex flex-col md:flex-row items-center gap-6 md:gap-8 border-t border-white/5 w-full justify-center lg:justify-start">
              
              {/* Avatars */}
              <div className="flex flex-col items-center md:items-start gap-1">
                <div className="flex -space-x-3">
                  {[
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&auto=format&q=80',
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&fit=crop&auto=format&q=80',
                    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&fit=crop&auto=format&q=80',
                    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&fit=crop&auto=format&q=80',
                  ].map((src, i) => (
                    <img
                      key={i}
                      className="w-9 h-9 rounded-full border-2 border-[#030306] object-cover"
                      src={src}
                      alt={`User ${i + 1}`}
                    />
                  ))}
                </div>
                <span className="text-[10px] text-gray-500 font-sans mt-1">4.9/5 from 12k reviews</span>
              </div>

              {/* Vertical divider */}
              <div className="hidden md:block w-px h-10 bg-white/10" />

              {/* Grid of 4 counters */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-left">
                <div>
                  <span className="text-white font-extrabold text-sm block leading-none">
                    <Counter value={100} suffix="K+" />
                  </span>
                  <span className="text-[9px] text-gray-500 font-bold block mt-1 uppercase tracking-widest leading-none">Active Users</span>
                </div>
                <div>
                  <span className="text-white font-extrabold text-sm block leading-none">
                    <Counter value={5} suffix="M+" />
                  </span>
                  <span className="text-[9px] text-gray-500 font-bold block mt-1 uppercase tracking-widest leading-none">Meals cooked</span>
                </div>
                <div>
                  <span className="text-white font-extrabold text-sm block leading-none">
                    <Counter value={2} suffix="M+" />
                  </span>
                  <span className="text-[9px] text-gray-500 font-bold block mt-1 uppercase tracking-widest leading-none">Workouts</span>
                </div>
                <div>
                  <span className="text-white font-extrabold text-sm block leading-none">
                    <Counter value={98} suffix="%" />
                  </span>
                  <span className="text-[9px] text-gray-500 font-bold block mt-1 uppercase tracking-widest leading-none">Goal Success</span>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Battle Ropes Cinematic Image & Floating Glass Cards */}
          <div className="lg:col-span-6 relative flex justify-center items-center h-[500px] lg:h-[600px] w-full">
            
            {/* Cinematic background circle glow (Rim light support) */}
            <div className="absolute inset-0 w-full h-full flex items-center justify-center">
              <div className="w-[85%] h-[85%] rounded-full bg-emerald-500/20 blur-[60px] pointer-events-none animate-pulse-slow"></div>
            </div>

            {/* Glowing neon green energy trails (GSAP wave wobble targeted) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-75" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path
                id="rope-trail-1"
                d="M 20 45 Q 40 10 50 65 T 85 45"
                fill="none"
                stroke="#10b981"
                strokeWidth="0.6"
              />
              <path
                id="rope-trail-2"
                d="M 25 55 Q 35 85 62 25 T 90 55"
                fill="none"
                stroke="#34d399"
                strokeWidth="0.4"
              />
            </svg>

            {/* AI Energy Flow Beam Particles (GSAP Animated Coordinates) */}
            <div className="absolute w-2 h-2 rounded-full bg-primary-400 z-20 pointer-events-none beam-particle-1 opacity-0" style={{ left: '50%', top: '50%', filter: 'drop-shadow(0 0 5px #10b981)' }} />
            <div className="absolute w-2 h-2 rounded-full bg-primary-400 z-20 pointer-events-none beam-particle-2 opacity-0" style={{ left: '50%', top: '50%', filter: 'drop-shadow(0 0 5px #10b981)' }} />
            <div className="absolute w-2 h-2 rounded-full bg-primary-400 z-20 pointer-events-none beam-particle-3 opacity-0" style={{ left: '50%', top: '50%', filter: 'drop-shadow(0 0 5px #10b981)' }} />
            <div className="absolute w-2 h-2 rounded-full bg-primary-400 z-20 pointer-events-none beam-particle-4 opacity-0" style={{ left: '50%', top: '50%', filter: 'drop-shadow(0 0 5px #10b981)' }} />
            <div className="absolute w-2 h-2 rounded-full bg-primary-400 z-20 pointer-events-none beam-particle-5 opacity-0" style={{ left: '50%', top: '50%', filter: 'drop-shadow(0 0 5px #10b981)' }} />

            {/* Animated spark particles */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={`spark-${i}`}
                className="absolute w-1.5 h-1.5 bg-gradient-to-tr from-yellow-400 to-primary-400 z-10 rounded-sm"
                style={{
                  bottom: '25%',
                  left: `${30 + Math.random() * 40}%`,
                  filter: 'blur(0.5px) drop-shadow(0 0 4px #fbbf24)',
                }}
                animate={{
                  y: [0, -160],
                  x: [0, Math.random() * 40 - 20],
                  scale: [1, 0.4],
                  opacity: [0, 0.8, 0],
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Infinity,
                  ease: 'easeOut',
                  delay: Math.random() * 2.5,
                }}
              />
            ))}

            {/* Battle Ropes Young Woman Illustration */}
            <motion.div
              className="relative w-full h-full max-w-[450px] lg:max-w-none select-none flex items-center justify-center z-10"
              animate={{
                y: [0, -8, 0],
                scale: [1, 1.012, 1]
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
                ease: 'easeInOut'
              }}
              style={{ x: springX, y: springY }}
            >
              <img
                src="/hero-battle-ropes.png"
                alt="NutriFit Elite Battle Rope Training"
                className="w-full h-full object-contain mix-blend-screen"
              />
            </motion.div>

            {/* FLOATING GLASS CARDS WITH MOUSE PARALLAX SHIFTS */}
            
            {/* 1. Calories Burned Card */}
            <motion.div
              style={{ x: springX, y: springY }}
              className="absolute left-[-20px] top-[10%] z-20 w-[150px] md:w-[170px] card-glow-1"
            >
              <GlassCard variant="dark" className="!p-3 md:!p-4 border border-emerald-500/20 shadow-2xl animate-float transition-all duration-200" hoverEffect={false}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-primary-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                    <Flame className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[10px] text-gray-500 block leading-none">CALORIES</span>
                    <span className="font-display font-extrabold text-white text-sm md:text-base leading-none block mt-1">
                      {calories} kcal
                    </span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            {/* 2. Heart Rate Card */}
            <motion.div
              style={{ x: useSpring(mouseX, { damping: 40, stiffness: 350 }), y: useSpring(mouseY, { damping: 40, stiffness: 350 }) }}
              className="absolute right-[-10px] top-[20%] z-20 w-[140px] md:w-[160px] card-glow-2"
            >
              <GlassCard variant="dark" className="!p-3 md:!p-4 border border-red-500/20 shadow-2xl animate-float-slow transition-all duration-200" hoverEffect={false}>
                <div className="flex items-center gap-2">
                  <motion.div 
                    className="w-8 h-8 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-500"
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
                  >
                    <Heart className="w-4.5 h-4.5 fill-red-500" />
                  </motion.div>
                  <div>
                    <span className="text-[10px] text-gray-500 block leading-none">HEART RATE</span>
                    <span className="font-display font-extrabold text-white text-sm md:text-base leading-none block mt-1">
                      {heartRate} bpm
                    </span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            {/* 3. Today's Goal */}
            <motion.div
              style={{ x: useSpring(mouseX, { damping: 60, stiffness: 450 }), y: useSpring(mouseY, { damping: 60, stiffness: 450 }) }}
              className="absolute left-[-30px] bottom-[25%] z-20 w-[160px] md:w-[190px] card-glow-3"
            >
              <GlassCard variant="dark" className="!p-3.5 border border-primary-500/15 shadow-2xl animate-float-slow transition-all duration-200" hoverEffect={false}>
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-primary-400">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <span className="text-[9px] text-gray-500 block leading-none uppercase">Today's Session</span>
                    <span className="font-display font-extrabold text-white text-xs md:text-sm block mt-1 leading-none">Rope Slam (Set 4/5)</span>
                    <div className="w-full bg-white/10 rounded-full h-1 mt-2 overflow-hidden">
                      <motion.div 
                        className="bg-emerald-400 h-full rounded-full w-[80%]" 
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        style={{ originX: 0 }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            {/* 4. BMI Score */}
            <motion.div
              style={{ x: springX, y: springY }}
              className="absolute right-[-20px] bottom-[15%] z-20 w-[140px] md:w-[150px] card-glow-4"
            >
              <GlassCard variant="dark" className="!p-3 border border-emerald-500/10 shadow-2xl animate-float transition-all duration-200" hoverEffect={false}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-primary-400">
                    <Calculator className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="text-[9px] text-gray-500 block leading-none">BMI SCORE</span>
                    <span className="font-display font-extrabold text-white text-sm md:text-base block mt-1 leading-none">22.4 <span className="text-[10px] text-emerald-400 font-semibold">(Fit)</span></span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            {/* 5. Water Intake tracker */}
            <motion.div
              style={{ x: useSpring(mouseX, { damping: 45, stiffness: 380 }), y: useSpring(mouseY, { damping: 45, stiffness: 380 }) }}
              className="absolute left-[30%] bottom-[-15px] z-20 w-[140px] md:w-[160px] card-glow-5"
            >
              <GlassCard variant="dark" className="!p-3 border border-blue-500/20 shadow-2xl animate-float transition-all duration-200" hoverEffect={false}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <Droplet className="w-4.5 h-4.5" />
                  </div>
                  <div className="flex-1">
                    <span className="text-[9px] text-gray-500 block leading-none">HYDRATION</span>
                    <span className="font-display font-extrabold text-white text-xs md:text-sm block mt-1 leading-none">
                      <Counter value={waterAmount} /> / 3,000 ml
                    </span>
                    <div className="w-full bg-white/10 rounded-full h-1 mt-2 overflow-hidden">
                      <motion.div 
                        className="bg-blue-400 h-full rounded-full w-full" 
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: waterAmount / 3000 }}
                        style={{ originX: 0 }}
                        transition={{ duration: 1.8, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5">
          <span className="text-[8px] font-bold text-gray-500 uppercase tracking-widest leading-none">Scroll Down</span>
          <motion.div
            className="w-6 h-10 rounded-full border-2 border-primary-500/40 bg-black/45 shadow-[0_0_10px_rgba(16,185,129,0.15)] flex items-start justify-center p-1"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <motion.div className="w-1.5 h-1.5 rounded-full bg-primary-500"></motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
