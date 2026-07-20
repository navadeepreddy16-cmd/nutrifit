import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ScrollEnergyLine = () => {
  const { scrollYProgress } = useScroll();
  
  // Transform scroll progress directly into pathLength [0, 1]
  const pathLength = useTransform(scrollYProgress, [0, 0.98], [0, 1]);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-hidden select-none">
      <svg
        className="w-full h-full"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        <defs>
          <linearGradient id="energyLineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#34d399" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#059669" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* 1. Subtle glowing blur path */}
        <motion.path
          d="M 50,0 L 50,100"
          fill="none"
          stroke="#10b981"
          strokeWidth="0.4"
          className="opacity-20 blur-[3px]"
          style={{ pathLength }}
        />

        {/* 2. Primary drawing dashed path representing digital data flows */}
        <motion.path
          d="M 50,0 L 50,100"
          fill="none"
          stroke="url(#energyLineGrad)"
          strokeWidth="0.12"
          strokeDasharray="1.5, 1" // creates digital pulse indicators
          style={{ pathLength }}
          className="drop-shadow-[0_0_6px_#10b981]"
        />

      </svg>
    </div>
  );
};

export default ScrollEnergyLine;
