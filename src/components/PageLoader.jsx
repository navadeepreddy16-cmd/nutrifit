import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame } from 'lucide-react';

const PageLoader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Lock body scroll during preload
    document.body.style.overflow = 'hidden';

    // Simulate progress filling over 1.2s
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 50);

    // Fade out after 1.5s total
    const timer = setTimeout(() => {
      setIsVisible(false);
      document.body.style.overflow = '';
      if (onComplete) onComplete();
    }, 1500);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="fixed inset-0 w-full h-full bg-[#030306] z-[99999] flex flex-col items-center justify-center pointer-events-auto"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {/* Subtle grid background inside preloader */}
          <div className="absolute inset-0 grid-bg opacity-15" />

          <div className="flex flex-col items-center space-y-6 z-10">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-3"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary-500 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/25">
                <Flame className="w-8 h-8 text-black" />
              </div>
              <span className="font-display font-extrabold text-3xl tracking-tight text-white">
                Nutri<span className="text-primary-500">Fit</span>
              </span>
            </motion.div>

            {/* Progress Container */}
            <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-primary-500 to-emerald-400 rounded-full w-full"
                style={{ scaleX: progress / 100, originX: 0 }}
                transition={{ ease: 'easeOut' }}
              />
            </div>
            
            {/* Loading text status */}
            <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest leading-none">
              Initializing Engine
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PageLoader;
