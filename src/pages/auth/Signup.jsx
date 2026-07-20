import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Eye, EyeOff, Calendar, Flame, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/Button';
import GlassCard from '../../components/GlassCard';

const Signup = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const tempErrors = {};
    if (!name.trim()) {
      tempErrors.name = 'Full Name is required';
    }
    if (!email) {
      tempErrors.email = 'Email address is required';
    } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!password) {
      tempErrors.password = 'Password is required';
    } else if (password.length < 6) {
      tempErrors.password = 'Password must be at least 6 characters long';
    }
    if (age && (parseInt(age) < 12 || parseInt(age) > 120)) {
      tempErrors.age = 'Age must be between 12 and 120';
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    const success = await register(name, email, password, age);
    setIsSubmitting(false);

    if (success) {
      navigate('/dashboard');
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
            Create your new account
          </p>
        </div>

        {/* Input Form Glass wrapper card */}
        <GlassCard className="border border-white/5 bg-black/45 shadow-[0_20px_50px_rgba(0,0,0,0.6)]" hoverEffect={false}>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="text-xs text-gray-500 font-bold uppercase tracking-wider block text-left">
                Full Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                  <User className="w-4.5 h-4.5" />
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: '' });
                  }}
                  placeholder="Alex Johnson"
                  className={`w-full bg-white/5 border rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 font-sans text-sm transition-colors ${
                    errors.name ? 'border-red-500/50' : 'border-white/10'
                  }`}
                />
              </div>
              {errors.name && (
                <span className="text-red-500 text-xs font-semibold block text-left">{errors.name}</span>
              )}
            </div>

            {/* Email Address */}
            <div className="space-y-1.5">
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
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                  placeholder="name@example.com"
                  className={`w-full bg-white/5 border rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 font-sans text-sm transition-colors ${
                    errors.email ? 'border-red-500/50' : 'border-white/10'
                  }`}
                />
              </div>
              {errors.email && (
                <span className="text-red-500 text-xs font-semibold block text-left">{errors.email}</span>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs text-gray-500 font-bold uppercase tracking-wider block text-left">
                Password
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

            {/* Age (Optional) */}
            <div className="space-y-1.5">
              <label className="text-xs text-gray-500 font-bold uppercase tracking-wider block text-left">
                Age (Optional)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                  <Calendar className="w-4.5 h-4.5" />
                </div>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => {
                    setAge(e.target.value);
                    if (errors.age) setErrors({ ...errors, age: '' });
                  }}
                  placeholder="25"
                  className={`w-full bg-white/5 border rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 font-sans text-sm transition-colors ${
                    errors.age ? 'border-red-500/50' : 'border-white/10'
                  }`}
                />
              </div>
              {errors.age && (
                <span className="text-red-500 text-xs font-semibold block text-left">{errors.age}</span>
              )}
            </div>

            {/* Terms Consent */}
            <p className="text-[10px] text-gray-500 font-semibold text-left leading-relaxed">
              By signing up, you agree to our{' '}
              <span className="text-primary-400 cursor-pointer">Terms of Service</span> and{' '}
              <span className="text-primary-400 cursor-pointer">Privacy Policy</span>.
            </p>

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
                  Register Profile
                  <ArrowRight className="w-4.5 h-4.5" />
                </>
              )}
            </Button>
          </form>
        </GlassCard>

        {/* Footer Link redirect triggers */}
        <p className="text-center mt-6 text-xs text-gray-500 font-semibold">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-primary-400 hover:text-primary-300 font-bold transition-colors"
          >
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Signup;
