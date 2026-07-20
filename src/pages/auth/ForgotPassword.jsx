import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Flame, ArrowLeft, ArrowRight, HelpCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/Button';
import GlassCard from '../../components/GlassCard';

const ForgotPassword = () => {
  const { requestPasswordReset } = useAuth();

  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [resetUrl, setResetUrl] = useState('');
  const [error, setError] = useState('');

  const validateForm = () => {
    if (!email) {
      setError('Email address is required');
      return false;
    }
    if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
      setError('Please enter a valid email address');
      return false;
    }
    setError('');
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    const url = await requestPasswordReset(email);
    setIsSubmitting(false);

    if (url) {
      setResetUrl(url);
    }
  };

  return (
    <div className="min-h-screen bg-[#030306] flex items-center justify-center py-20 px-4 relative overflow-hidden font-sans">
      {/* Background spot glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full glow-spot-emerald pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] rounded-full glow-spot-mint pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

      {/* Main card box container */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-[420px] relative z-10"
      >
        {/* Logo header */}
        <div className="flex flex-col items-center mb-8">
          <Link to="/" className="flex items-center gap-2 group mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-500 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/20 group-hover:scale-105 transition-transform duration-300">
              <Flame className="w-5 h-5 text-black" />
            </div>
            <span className="font-display font-extrabold text-2xl tracking-tight text-white">
              Nutri<span className="text-primary-500">Fit</span>
            </span>
          </Link>
          <p className="text-xs text-gray-500 font-semibold uppercase tracking-widest leading-none">
            Reset your account password
          </p>
        </div>

        {/* Input Form Glass wrapper card */}
        <GlassCard className="border border-white/5 bg-black/45 shadow-[0_20px_50px_rgba(0,0,0,0.6)]" hoverEffect={false}>
          {resetUrl ? (
            <div className="space-y-6 text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h4 className="font-display font-bold text-white text-base">Reset URL Generated</h4>
                <p className="text-xs text-gray-400 leading-relaxed font-sans">
                  We have generated your secure reset password link. For ease of local testing, click the link below to load the reset page:
                </p>
              </div>

              {/* Dev/testing assistance reset URL container */}
              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl break-all">
                <Link
                  to={`/reset-password?token=${resetUrl.split('?token=')[1]}`}
                  className="text-xs text-primary-400 hover:text-primary-300 font-semibold underline"
                >
                  {resetUrl}
                </Link>
              </div>

              <div className="flex gap-4">
                <Link to="/login" className="flex-1">
                  <Button variant="outline" className="w-full justify-center gap-1.5 py-3 text-xs">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Login
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <p className="text-xs text-gray-400 leading-relaxed font-sans text-left">
                Enter the email address registered to your account and we will generate a secure reset token link.
              </p>

              {/* Email Address */}
              <div className="space-y-2">
                <label className="text-xs text-gray-500 font-bold uppercase tracking-wider block text-left">
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="name@example.com"
                    className={`w-full bg-white/5 border rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 font-sans text-sm transition-colors ${
                      error ? 'border-red-500/50' : 'border-white/10'
                    }`}
                  />
                </div>
                {error && (
                  <span className="text-red-500 text-xs font-semibold block text-left">{error}</span>
                )}
              </div>

              {/* Submit button */}
              <Button
                type="submit"
                variant="glow"
                className="w-full justify-center gap-2 py-3.5 rounded-xl font-bold font-sans text-black"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 rounded-full border-2 border-black border-t-transparent animate-spin" />
                ) : (
                  <>
                    Request Reset Link
                    <ArrowRight className="w-4.5 h-4.5" />
                  </>
                )}
              </Button>
            </form>
          )}
        </GlassCard>

        {/* Footer Link redirect triggers */}
        <p className="text-center mt-6 text-xs text-gray-500 font-semibold">
          Remembered your password?{' '}
          <Link
            to="/login"
            className="text-primary-400 hover:text-primary-300 font-bold transition-colors"
          >
            Back to login
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default ForgotPassword;
