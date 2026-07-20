import React, { useEffect, useState, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LogoCloud from './components/LogoCloud';
import AnimatedBackground from './components/AnimatedBackground';
import AICoachPreview from './components/AICoachPreview';
import CustomCursor from './components/CustomCursor';
import PageLoader from './components/PageLoader';
import ScrollEnergyLine from './components/ScrollEnergyLine';

// Authentic Auth Module Components
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Toast from './components/Toast';
import { AuthProvider, useAuth } from './context/AuthContext';

// Lazy load below-the-fold components to reduce initial page load chunk size
const Features = React.lazy(() => import('./components/Features'));
const InteractiveDemo = React.lazy(() => import('./components/InteractiveDemo'));
const AIDemoSection = React.lazy(() => import('./components/AIDemoSection'));
const HowItWorks = React.lazy(() => import('./components/HowItWorks'));
const Progress = React.lazy(() => import('./components/Progress'));
const Testimonials = React.lazy(() => import('./components/Testimonials'));
const MobileShowcase = React.lazy(() => import('./components/MobileShowcase'));
const Pricing = React.lazy(() => import('./components/Pricing'));
const FAQ = React.lazy(() => import('./components/FAQ'));
const CTA = React.lazy(() => import('./components/CTA'));
const Footer = React.lazy(() => import('./components/Footer'));

// Premium SVG Wave Divider between sections
const WaveDivider = ({ flip = false, className = "" }) => (
  <div className={`w-full overflow-hidden leading-none select-none pointer-events-none relative z-10 ${className}`}>
    <svg 
      viewBox="0 0 1200 120" 
      preserveAspectRatio="none"
      className={`relative block w-full h-[40px] md:h-[60px] fill-[#030306] ${flip ? 'rotate-180' : ''}`}
    >
      <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,94.9,26.2,162.87,40.45,249.52,69.72,321.39,56.44Z" />
    </svg>
  </div>
);

// Landing Page View Component
function LandingPage() {
  const [isLoading, setIsLoading] = useState(true);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    // If loading screen is active, do not run Lenis scrolling
    if (isLoading) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // momentum inertia ease
      smoothWheel: true,
    });

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, [isLoading]);

  return (
    <div className="min-h-screen bg-transparent overflow-x-hidden antialiased text-gray-200 relative">
      {/* Fullscreen 1.5s Preloader */}
      <PageLoader onComplete={() => setIsLoading(false)} />

      {/* Floating Glowing Custom Cursor */}
      <CustomCursor />

      {/* World-class Fixed Animated Particles Backdrop */}
      <AnimatedBackground />

      {/* AI Energy Flow: Scroll-linked glowing line */}
      <ScrollEnergyLine />

      {/* Floating Interactive AI Coach Chat Assistant */}
      <AICoachPreview />

      <Navbar />

      {/* Hero Section: Fade + Scale Reveal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={!isLoading ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
      >
        <Hero />
      </motion.div>

      {/* Logo Cloud partner marquee */}
      <div className="content-visibility-auto"><LogoCloud /></div>

      <Suspense fallback={
        <div className="py-20 flex items-center justify-center text-primary-400 font-bold uppercase tracking-widest text-[10px]">
          Loading Content Module...
        </div>
      }>
        {/* Features Grid: Stagger reveals inside component */}
        <div className="content-visibility-auto"><Features /></div>

        <WaveDivider className="bg-[#030306] opacity-40" />

        {/* Interactive AI Plan Generation Demo Section */}
        <div className="content-visibility-auto"><AIDemoSection /></div>

        {/* Laptop & Mobile Mockup Preview: Clean Fade Up Reveal */}
        <motion.div
          className="content-visibility-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <InteractiveDemo />
        </motion.div>

        <WaveDivider flip={true} className="bg-[#030306] opacity-40" />

        {/* JourneyTimeline Step Stepper */}
        <div className="content-visibility-auto"><HowItWorks /></div>

        {/* Statistics Accomplishments counters: Count Up triggers inside */}
        <div className="content-visibility-auto"><Progress /></div>

        <WaveDivider className="bg-[#030306] opacity-30" />

        {/* Athletes Carousel reviews: Fade Up Reveal */}
        <motion.div
          className="content-visibility-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <Testimonials />
        </motion.div>

        {/* Smartphone screens showcase */}
        <div className="content-visibility-auto"><MobileShowcase /></div>

        {/* Pricing Comparison tables: Reveal on Scroll */}
        <motion.div
          className="content-visibility-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-30px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <Pricing />
        </motion.div>

        {/* FAQ Accordions */}
        <div className="content-visibility-auto"><FAQ /></div>

        <WaveDivider flip={true} className="bg-[#030306] opacity-40" />

        {/* Bottom CTA Block: Zoom In Reveal */}
        <motion.div
          className="content-visibility-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <CTA />
        </motion.div>

        {/* Footer: Fade In Reveal */}
        <motion.div
          className="content-visibility-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Footer />
        </motion.div>
      </Suspense>
    </div>
  );
}

// Global Router Content Shell
const AppContent = () => {
  const { toast, closeNotification } = useAuth();

  return (
    <>
      {/* Global custom Toast overlay helper */}
      <Toast message={toast.message} type={toast.type} onClose={closeNotification} />
      
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        {/* Protected user board view wrapper */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        {/* Fallback route redirection to Landing Page */}
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </>
  );
};

// Root Entry Component
function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
