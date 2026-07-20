import React, { useEffect, useRef } from 'react';

const AnimatedBackground = () => {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const glowEl = glowRef.current;
    if (!glowEl) return;

    let ticking = false;
    const handleMouseMove = (e) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (glowEl) {
            glowEl.style.transform = `translate3d(${e.clientX - 400}px, ${e.clientY - 400}px, 0)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationFrameId;
    let particles = [];
    
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle Class
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 1.2 + 0.5; // smaller size
        this.speedX = Math.random() * 0.2 - 0.1;
        this.speedY = Math.random() * -0.2 - 0.05; // slower speed
        this.opacity = Math.random() * 0.3 + 0.1;
      }
      
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        if (this.y < 0) {
          this.y = canvas.height;
          this.x = Math.random() * canvas.width;
        }
        if (this.x < 0 || this.x > canvas.width) {
          this.speedX = -this.speedX;
        }
      }
      
      draw() {
        ctx.fillStyle = `rgba(16, 185, 129, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Populate particles (reduced for massive CPU savings)
    const init = () => {
      particles = [];
      const numberOfParticles = Math.min(15, Math.floor((canvas.width * canvas.height) / 100000));
      for (let i = 0; i < numberOfParticles; i++) {
        particles.push(new Particle());
      }
    };
    
    init();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      
      animationFrameId = requestAnimationFrame(animate);
    };
    
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full -z-50 bg-[#030306] overflow-hidden pointer-events-none">
      {/* 1. Grid backdrop */}
      <div className="absolute inset-0 grid-bg opacity-15" />

      {/* 2. Slow spinning Aurora mesh glows */}
      <div className="absolute w-[500px] h-[500px] rounded-full glow-spot-emerald top-[-150px] left-[-150px] animate-spin-slow pointer-events-none opacity-10" />
      <div className="absolute w-[400px] h-[400px] rounded-full glow-spot-mint bottom-[-150px] right-[-150px] animate-pulse-slow pointer-events-none opacity-10" />

      {/* 3. Mouse-Follow Radial Spotlight Glow (Direct DOM translate3d style updates) */}
      <div
        ref={glowRef}
        className="absolute w-[800px] h-[800px] rounded-full opacity-20 blur-[120px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, transparent 60%)',
          left: 0,
          top: 0,
          transform: 'translate3d(-1000px, -1000px, 0)', // offscreen start
        }}
      />

      {/* 4. Canvas Floating Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-45" />
    </div>
  );
};

export default AnimatedBackground;
