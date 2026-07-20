import React from 'react';
import { motion } from 'framer-motion';

const Button = ({
  children,
  variant = 'primary',
  onClick,
  className = '',
  href,
  ...props
}) => {
  const baseStyle =
    'inline-flex items-center justify-center font-display font-semibold transition-all duration-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-black cursor-pointer text-sm md:text-base px-6 py-2.5 md:px-8 md:py-3 relative overflow-hidden group';

  const variants = {
    primary:
      'bg-gradient-to-r from-primary-500 to-emerald-400 text-black shadow-lg shadow-primary-500/20 hover:shadow-primary-500/40 relative overflow-hidden after:absolute after:inset-0 after:bg-white/10 after:opacity-0 hover:after:opacity-100 after:transition-opacity',
    secondary:
      'bg-white hover:bg-gray-100 text-black shadow-lg',
    outline:
      'border-2 border-primary-500/30 text-white hover:border-primary-400 hover:bg-primary-500/5',
    glass:
      'glass-panel text-white hover:bg-white/10 border border-primary-500/20 shadow-md',
    glow:
      'bg-primary-500 text-black shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.65)]',
  };

  const combinedStyle = `${baseStyle} ${variants[variant]} ${className}`;

  // SVG perimeter trace element
  const borderBeam = (
    <svg 
      className="absolute inset-0 w-full h-full rounded-full overflow-hidden pointer-events-none z-10" 
      viewBox="0 0 200 60" 
      preserveAspectRatio="none"
    >
      <motion.rect
        x="1.5"
        y="1.5"
        width="197"
        height="57"
        rx="28.5"
        fill="none"
        stroke="#10b981"
        strokeWidth="2"
        strokeDasharray="600"
        initial={{ strokeDashoffset: 600 }}
        whileHover={{ strokeDashoffset: 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="opacity-70"
      />
    </svg>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={combinedStyle}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        {...props}
      >
        {borderBeam}
        <span className="relative z-20 flex items-center gap-2">{children}</span>
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={combinedStyle}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      {...props}
    >
      {borderBeam}
      <span className="relative z-20 flex items-center gap-2">{children}</span>
    </motion.button>
  );
};

export default Button;
