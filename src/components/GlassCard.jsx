import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({
  children,
  className = '',
  hoverEffect = true,
  accentBorder = false,
  variant = 'light', // light, dark, green
  ...props
}) => {
  const baseStyle = 'rounded-2xl p-6 md:p-8 overflow-hidden relative z-10 group/card';
  
  const variants = {
    light: 'glass-panel',
    dark: 'glass-panel-dark',
    green: 'glass-panel-green',
  };

  const borderStyle = accentBorder ? 'glass-card-accent-border' : '';

  // Throttled direct DOM manipulation (0 React state updates!)
  let ticking = false;
  const handleMouseMove = (e) => {
    const cardEl = e.currentTarget;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (!ticking) {
      window.requestAnimationFrame(() => {
        if (cardEl) {
          const { left, top, width, height } = cardEl.getBoundingClientRect();
          const x = clientX - left;
          const y = clientY - top;
          
          cardEl.style.setProperty('--mouse-x', `${x}px`);
          cardEl.style.setProperty('--mouse-y', `${y}px`);

          if (hoverEffect) {
            const maxTilt = 6; // slightly gentler for better stability
            const rX = ((y / height) - 0.5) * -maxTilt;
            const rY = ((x / width) - 0.5) * maxTilt;
            cardEl.style.transform = `perspective(1000px) rotateX(${rX}deg) rotateY(${rY}deg)`;
          }
        }
        ticking = false;
      });
      ticking = true;
    }
  };

  const handleMouseLeave = (e) => {
    const cardEl = e.currentTarget;
    window.requestAnimationFrame(() => {
      if (cardEl) {
        cardEl.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
      }
    });
  };

  return (
    <motion.div
      className={`${baseStyle} ${variants[variant]} ${borderStyle} ${
        hoverEffect ? 'glass-panel-hover hover-glow-card' : ''
      } ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {/* AI Energy Flow Border Trace */}
      {hoverEffect && (
        <svg 
          className="absolute inset-0 w-full h-full pointer-events-none z-30" 
          viewBox="0 0 100 100" 
          preserveAspectRatio="none"
        >
          <motion.rect
            x="0.8"
            y="0.8"
            width="98.4"
            height="98.4"
            rx="6"
            fill="none"
            stroke="#10b981"
            strokeWidth="0.8"
            strokeDasharray="400"
            initial={{ strokeDashoffset: 400 }}
            whileHover={{ strokeDashoffset: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="opacity-45"
          />
        </svg>
      )}

      {children}
    </motion.div>
  );
};

export default GlassCard;
