import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const CustomCursor = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Define 5 trails with increasing spring damping (creates trail lag)
  const springs = [
    {
      x: useSpring(cursorX, { damping: 30, stiffness: 350, mass: 0.2 }),
      y: useSpring(cursorY, { damping: 30, stiffness: 350, mass: 0.2 })
    },
    {
      x: useSpring(cursorX, { damping: 35, stiffness: 300, mass: 0.25 }),
      y: useSpring(cursorY, { damping: 35, stiffness: 300, mass: 0.25 })
    },
    {
      x: useSpring(cursorX, { damping: 40, stiffness: 250, mass: 0.3 }),
      y: useSpring(cursorY, { damping: 40, stiffness: 250, mass: 0.3 })
    },
    {
      x: useSpring(cursorX, { damping: 45, stiffness: 200, mass: 0.35 }),
      y: useSpring(cursorY, { damping: 45, stiffness: 200, mass: 0.35 })
    },
    {
      x: useSpring(cursorX, { damping: 50, stiffness: 150, mass: 0.4 }),
      y: useSpring(cursorY, { damping: 50, stiffness: 150, mass: 0.4 })
    }
  ];

  useEffect(() => {
    // Detect mobile touch
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    setIsVisible(true);

    const moveCursor = (e) => {
      cursorX.set(e.clientX - 16); // Center relative to 32px diameter
      cursorY.set(e.clientY - 16);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('cursor-pointer') ||
        target.closest('.cursor-pointer');
      
      setIsHovered(!!isInteractive);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Draw trailing rings */}
      {springs.map((spr, index) => {
        // Size scales down along the trail
        const size = index === 0 ? 32 : Math.max(8, 28 - index * 5);
        const opacity = Math.max(0.05, 0.4 - index * 0.08);

        return (
          <motion.div
            key={index}
            className="fixed top-0 left-0 rounded-full pointer-events-none z-[99999] mix-blend-screen hidden md:block"
            style={{
              x: spr.x,
              y: spr.y,
              width: size,
              height: size,
              scale: isHovered ? (index === 0 ? 1.4 : 1.1) : 1,
              border: index === 0 ? '1px solid rgba(16, 185, 129, 0.6)' : 'none',
              backgroundColor: index === 0 
                ? (isHovered ? 'rgba(16, 185, 129, 0.15)' : 'rgba(16, 185, 129, 0.05)')
                : `rgba(16, 185, 129, ${opacity})`,
              boxShadow: index === 0 
                ? (isHovered ? '0 0 15px rgba(16, 185, 129, 0.4)' : '0 0 8px rgba(16, 185, 129, 0.15)')
                : 'none',
              transition: 'scale 0.2s ease-out'
            }}
          />
        );
      })}
    </>
  );
};

export default CustomCursor;
