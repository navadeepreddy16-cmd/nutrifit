import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, X, ChevronDown, Sparkles, Send } from 'lucide-react';
import GlassCard from './GlassCard';

const AICoachPreview = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState('');
  
  const chatEndRef = useRef(null);

  const initialDialog = [
    "Hi! I'm Nutri AI.",
    "I can help you build your diet and coordinate workout progressive overloads.",
    "What is your fitness goal?"
  ];

  // Auto-scroll chat box to bottom
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Load initial prompt sequence on mount or window open
  useEffect(() => {
    if (!isOpen) return;
    if (messages.length > 0) return;

    setIsTyping(true);
    let currentIdx = 0;

    const interval = setInterval(() => {
      if (currentIdx < initialDialog.length) {
        setIsTyping(false);
        setMessages((prev) => [...prev, { text: initialDialog[currentIdx], sender: 'ai' }]);
        currentIdx++;
        if (currentIdx < initialDialog.length) {
          setIsTyping(true);
        }
      } else {
        clearInterval(interval);
      }
    }, 1500);

    return () => clearInterval(interval);
  }, [isOpen, messages.length]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue;
    setInputValue('');

    // 1. Add User Message
    setMessages((prev) => [...prev, { text: userText, sender: 'user' }]);

    // 2. Set Typing Indicator
    setIsTyping(true);

    // 3. Generate Mock Reply based on keyword triggers
    setTimeout(() => {
      setIsTyping(false);
      const textLower = userText.toLowerCase();
      let reply = "Understood! I've logged that. We can calibrate your macros and structure a progression schedule inside your dashboard.";

      if (textLower.includes('gain') || textLower.includes('muscle') || textLower.includes('protein') || textLower.includes('bulk')) {
        reply = "Excellent focus! To build muscle, target a daily protein intake of 2.0g per kg of bodyweight, paired with a small 300 kcal surplus. Focus on compound lifts like squats and incline chest presses.";
      } else if (textLower.includes('lose') || textLower.includes('weight') || textLower.includes('fat') || textLower.includes('diet') || textLower.includes('slim')) {
        reply = "Fantastic choice! To burn body fat while preserving lean muscle mass, I recommend setting up a 400 kcal deficit, maintaining high protein, and adding kettlebell swings or battle rope slams.";
      } else if (textLower.includes('water') || textLower.includes('drink') || textLower.includes('hydrate')) {
        reply = "Hydration is key. I suggest drinking at least 3.5 liters of water daily to sustain metabolic rate, recovery speeds, and muscle glycogen volumizing.";
      }

      setMessages((prev) => [...prev, { text: reply, sender: 'ai' }]);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] font-sans pointer-events-auto select-none">
      
      {/* 1. Trigger Bubble */}
      <AnimatePresence>
        {!isOpen && (
          <div className="relative">
            {/* AI Energy Flow: Continuous pulsing green halo ring */}
            <div className="absolute inset-0 rounded-full border-2 border-primary-500/40 animate-ping pointer-events-none" />
            
            <motion.button
              onClick={() => setIsOpen(true)}
              className="w-14 h-14 rounded-full bg-gradient-to-tr from-primary-500 to-emerald-400 text-black flex items-center justify-center shadow-[0_0_25px_rgba(16,185,129,0.35)] hover:shadow-[0_0_35px_rgba(16,185,129,0.6)] cursor-pointer relative z-10"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              title="Open AI Assistant"
            >
              <Brain className="w-6 h-6 animate-pulse" />
            </motion.button>
          </div>
        )}
      </AnimatePresence>

      {/* 2. Chat Terminal Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 50 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-[300px] sm:w-[340px] shadow-2xl relative"
          >
            <div className="glass-overlay !p-0 rounded-2xl border border-emerald-500/20 overflow-hidden bg-black/60 shadow-[0_15px_50px_rgba(0,0,0,0.8)]">
              
              {/* Header */}
              <div className="bg-emerald-500/10 border-b border-white/5 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center text-black">
                    <Sparkles className="w-3.5 h-3.5 fill-black" />
                  </div>
                  <div>
                    <h5 className="font-display font-extrabold text-white text-xs leading-none">Nutri AI</h5>
                    <span className="text-[9px] text-primary-400 font-bold block mt-0.5 uppercase tracking-widest leading-none">AI Coach Engine</span>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-gray-400 hover:text-white p-1 rounded hover:bg-white/5 transition-all cursor-pointer"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>

              {/* Chat Message Stream */}
              <div className="p-4 space-y-3.5 h-[280px] overflow-y-auto select-text scrollbar-thin">
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    className={`flex gap-2.5 items-start ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-[10px] mt-0.5 ${
                      msg.sender === 'user' 
                        ? 'bg-primary-500/10 border border-primary-500/25 text-primary-400' 
                        : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                    }`}>
                      {msg.sender === 'user' ? '👤' : '🤖'}
                    </div>
                    <div className={`border rounded-2xl p-3 max-w-[80%] ${
                      msg.sender === 'user'
                        ? 'bg-primary-500/5 border-primary-500/10 rounded-tr-none text-left'
                        : 'bg-white/5 border-white/5 rounded-tl-none text-left'
                    }`}>
                      <p className="text-xs text-gray-300 font-medium leading-relaxed font-sans select-text">
                        {msg.text}
                      </p>
                    </div>
                  </motion.div>
                ))}

                {/* Typing Indicator (Glows softly) */}
                {isTyping && (
                  <motion.div
                    className="flex gap-2.5 items-start"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="w-6 h-6 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 text-[10px] mt-0.5">
                      🤖
                    </div>
                    <div className="bg-primary-500/[0.03] border border-primary-500/25 shadow-[0_0_10px_rgba(16,185,129,0.25)] rounded-2xl rounded-tl-none px-3.5 py-3 max-w-[80%] flex gap-1 items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </motion.div>
                )}

                <div ref={chatEndRef} />
              </div>

              {/* Chat Input Console form */}
              <form onSubmit={handleSubmit} className="p-3 border-t border-white/5 flex gap-2 items-center bg-black/40">
                <input
                  type="text"
                  required
                  placeholder="Ask Nutri AI..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl py-2 px-3.5 text-xs text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 font-sans"
                />
                <button
                  type="submit"
                  className="p-2 rounded-xl bg-primary-500 text-black hover:bg-primary-600 transition-all cursor-pointer shrink-0 shadow-lg shadow-primary-500/25 flex items-center justify-center"
                >
                  <Send className="w-3.5 h-3.5 fill-black" />
                </button>
              </form>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default AICoachPreview;
