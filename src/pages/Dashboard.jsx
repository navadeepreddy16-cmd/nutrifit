import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogOut, User, Mail, Calendar, Flame, ShieldAlert, Sparkles, Activity } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import GlassCard from '../components/GlassCard';

const Dashboard = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div className="min-h-screen bg-[#030306] py-20 px-4 relative overflow-hidden font-sans">
      {/* Background spot glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full glow-spot-emerald pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] rounded-full glow-spot-mint pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-8">
        {/* Navigation / Header */}
        <div className="flex items-center justify-between border-b border-white/5 pb-6">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary-500 to-primary-600 flex items-center justify-center shadow-lg shadow-primary-500/20 group-hover:scale-105 transition-transform duration-300">
              <Flame className="w-4.5 h-4.5 text-black" />
            </div>
            <span className="font-display font-extrabold text-xl tracking-tight text-white">
              Nutri<span className="text-primary-500">Fit</span>
            </span>
          </Link>

          <Button
            onClick={logout}
            variant="glass"
            className="gap-2 !px-4 !py-2 text-xs uppercase tracking-wider"
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </Button>
        </div>

        {/* Dashboard Shell Profile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-12 gap-8"
        >
          {/* Left Column: Welcome Details */}
          <div className="md:col-span-7 space-y-6">
            <GlassCard variant="dark" className="border border-white/5 flex flex-col items-start text-left space-y-4" hoverEffect={false}>
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-primary-400">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-primary-400 font-bold uppercase tracking-widest bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/25">Protected Account Portal</span>
                <h2 className="font-display font-extrabold text-2xl md:text-3xl text-white pt-1">
                  Welcome Back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-emerald-300">{user.name}</span>!
                </h2>
                <p className="text-xs text-gray-500 leading-relaxed font-sans pt-1">
                  Your physiological CNS profile is ready. You have successfully authenticated using JWT secure tokens.
                </p>
              </div>
            </GlassCard>

            {/* Quick Stats mock */}
            <div className="grid grid-cols-2 gap-4">
              <GlassCard className="border border-white/5 text-left !p-4" hoverEffect={false}>
                <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Account Tier</span>
                <span className="font-display font-black text-white text-base md:text-lg block mt-1">Premium Elite</span>
              </GlassCard>

              <GlassCard className="border border-white/5 text-left !p-4" hoverEffect={false}>
                <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider">Access Token</span>
                <span className="font-display font-black text-emerald-400 text-xs block mt-2 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5" />
                  Active JWT
                </span>
              </GlassCard>
            </div>
          </div>

          {/* Right Column: User Info Profile details */}
          <div className="md:col-span-5">
            <GlassCard className="border border-primary-500/15 shadow-[0_15px_40px_rgba(16,185,129,0.05)] h-full flex flex-col justify-between" hoverEffect={false}>
              <div className="space-y-6 text-left">
                <h4 className="font-display font-bold text-white text-base">User Details</h4>

                <div className="space-y-4">
                  {/* Name detail */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-400">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-500 block leading-none font-bold uppercase">Name</span>
                      <span className="text-xs text-white font-semibold block mt-1 leading-none">{user.name}</span>
                    </div>
                  </div>

                  {/* Email detail */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-400">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-500 block leading-none font-bold uppercase">Email Address</span>
                      <span className="text-xs text-white font-semibold block mt-1 leading-none">{user.email}</span>
                    </div>
                  </div>

                  {/* Age detail */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-400">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[9px] text-gray-500 block leading-none font-bold uppercase">Age</span>
                      <span className="text-xs text-white font-semibold block mt-1 leading-none">
                        {user.age ? `${user.age} years old` : 'Not provided'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/5 mt-6 text-left flex items-center gap-2 text-[10px] text-gray-500 font-semibold">
                <ShieldAlert className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>JWT Secure Connection Encrypted.</span>
              </div>
            </GlassCard>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
