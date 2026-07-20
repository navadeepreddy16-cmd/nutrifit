import React, { useState } from 'react';
import { Flame, Mail } from 'lucide-react';
import Button from './Button';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(`Subscribed ${email} successfully to the NutriFit newsletter!`);
    setEmail('');
  };

  const links = {
    Product: [
      { name: 'Features', href: '#features' },
      { name: 'How It Works', href: '#how-it-works' },
      { name: 'Dashboard', href: '#demo' },
      { name: 'FAQ', href: '#faq' },
    ],
    Company: [
      { name: 'About Us', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Press Kit', href: '#' },
    ],
    Legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'GDPR Compliance', href: '#' },
    ],
  };

  return (
    <footer className="bg-black text-gray-400 pt-24 pb-12 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Section: Branding, Links & Newsletter */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Logo & description */}
          <div className="col-span-2 md:col-span-4 space-y-6">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-500 to-primary-600 flex items-center justify-center shadow-md shadow-primary-500/20 group-hover:scale-105 transition-transform duration-300">
                <Flame className="w-5 h-5 text-black" />
              </div>
              <span className="font-display font-extrabold text-2xl tracking-tight text-white group-hover:text-primary-400 transition-colors duration-300">
                Nutri<span className="text-primary-500">Fit</span>
              </span>
            </a>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed font-sans font-normal">
              Personalized, AI-powered diet plans, workout tracking, and fitness coaching tailored specifically for your lifestyle and goals.
            </p>
            {/* Social media links */}
            <div className="flex gap-4">
              <a href="#" className="p-2.5 rounded-xl bg-white/5 hover:bg-primary-500 hover:text-black transition-all duration-300 border border-white/5" aria-label="Twitter">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-white/5 hover:bg-primary-500 hover:text-black transition-all duration-300 border border-white/5" aria-label="GitHub">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                  <path d="M9 18c-4.51 2-5-2-7-2" />
                </svg>
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-white/5 hover:bg-primary-500 hover:text-black transition-all duration-300 border border-white/5" aria-label="Instagram">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Categories Columns */}
          {Object.entries(links).map(([title, items]) => (
            <div key={title} className="col-span-1 md:col-span-2 space-y-4">
              <h4 className="font-display font-bold text-xs uppercase tracking-widest text-white">
                {title}
              </h4>
              <ul className="space-y-3 text-xs md:text-sm">
                {items.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className="hover:text-primary-400 transition-colors duration-200 font-sans font-normal"
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter signup form */}
          <div className="col-span-2 md:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-white">
              Newsletter
            </h4>
            <p className="text-xs text-gray-400 font-sans leading-relaxed font-normal">
              Receive updates on new athletic research and AI model releases.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="email"
                  required
                  placeholder="Enter email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-xs text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 font-sans"
                />
              </div>
              <Button variant="primary" type="submit" className="w-full !py-2 !text-xs">
                Subscribe
              </Button>
            </form>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] md:text-xs">
          <p className="font-sans">
            &copy; {currentYear} NutriFit App Inc. All rights reserved. Designed for elite progression.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-400 transition-colors">
              Security
            </a>
            <a href="#" className="hover:text-primary-400 transition-colors">
              Status
            </a>
            <a href="#" className="hover:text-primary-400 transition-colors">
              Cookie Preferences
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
