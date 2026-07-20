import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Eye, EyeOff, Flame, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/Button';
import GlassCard from '../../components/GlassCard';

const ResetPassword = () => {
  const { executePasswordReset } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successState, setSuccessState] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const tempErrors = {};
    if (!password) {
      tempErrors.password = 'New Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters long';
    }
    if (confirmPassword !== password) {
      tempErrors.confirmPassword = 'Passwords do not match';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    if (!token) {
      setErrors({ global: 'Reset token is missing from URL query' });
      return;
    }

    setIsSubmitting(true);
    const success = await executePasswordReset(token, password);
    setIsSubmitting(false);

    if (success) {
      setSuccessState(true);
      setTimeout(() => {
        navigate('/login');
      }, 3000);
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
            Reset Password Securely
          </p>
        </div>

        {/* Input Form Glass wrapper card */}
        <GlassCard className="border border-white/5 bg-black/45 shadow-[0_20px_50px_rgba(0,0,0,0.6)]" hoverEffect={false}>
          {successState ? (
            <div className="space-y-4 text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-6 h-6 animate-pulse" />
              </div>
              <h4 className="font-display font-bold text-white text-base">Password Updated</h4>
              <p className="text-xs text-gray-400 leading-relaxed font-sans">
                Your password has been changed. Redirecting to the Login screen in a few seconds...
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {!token && (
                <div className="p-3.5 bg-red-500/10 border border-red-500/25 text-red-400 rounded-xl text-xs font-semibold leading-relaxed text-left">
                  Reset token is missing or invalid. Please check the reset email link and make sure the token query is appended.
                </div>
              )}

              {/* Password */}
              <div className="space-y-2">
                <label className="text-xs text-gray-500 font-bold uppercase tracking-wider block text-left">
                  New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                    <Lock className="w-4.5 h-4.5" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors({ ...errors, password: '' });
                    }}
                    placeholder="••••••••"
                    className={`w-full bg-white/5 border rounded-xl py-3 pl-11 pr-11 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 font-sans text-sm transition-colors ${
                      errors.password ? 'border-red-500/50' : 'border-white/10'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-500 hover:text-white transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                  </button>
                </div>
                {errors.password && (
                  <span className="text-red-500 text-xs font-semibold block text-left">{errors.password}</span>
                )}
              </div>

              {/* Confirm Password */}
              <div className="space-y-2">
                <label className="text-xs text-gray-500 font-bold uppercase tracking-wider block text-left">
                  Confirm New Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                    <Lock className="w-4.5 h-4.5" />
                  </div>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (errors.confirmPassword) setErrors({ ...errors, confirmPassword: '' });
                    }}
                    placeholder="••••••••"
                    className={`w-full bg-white/5 border rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 font-sans text-sm transition-colors ${
                      errors.confirmPassword ? 'border-red-500/50' : 'border-white/10'
                    }`}
                  />
                </div>
                {errors.confirmPassword && (
                  <span className="text-red-500 text-xs font-semibold block text-left">{errors.confirmPassword}</span>
                )}
              </div>

              {/* Submit button */}
              <Button
                type="submit"
                variant="glow"
                className="w-full justify-center gap-2 py-3.5 rounded-xl font-bold font-sans text-black"
                disabled={isSubmitting || !token}
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 rounded-full border-2 border-black border-t-transparent animate-spin" />
                ) : (
                  <>
                    Update Password
                    <ArrowRight className="w-4.5 h-4.5" />
                  </>
                )}
              </Button>
            </form>
          )}
        </GlassCard>
      </motion.div>
    </div>
  );
};

export default ResetPassword;
