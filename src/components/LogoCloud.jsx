import React from 'react';

const LogoCloud = () => {
  const logos = [
    {
      name: 'Fitbit',
      svg: (
        <svg className="h-6 w-auto text-gray-500 fill-current group-hover:text-primary-400 transition-colors" viewBox="0 0 120 28">
          <circle cx="6" cy="14" r="2.5" />
          <circle cx="16" cy="14" r="2.5" />
          <circle cx="26" cy="14" r="2" />
          <circle cx="26" cy="7" r="1.5" />
          <circle cx="26" cy="21" r="1.5" />
          <circle cx="36" cy="14" r="1.5" />
          <circle cx="36" cy="8" r="1" />
          <circle cx="36" cy="20" r="1" />
          <text x="48" y="20" className="font-display font-black tracking-wider text-sm">FITBIT</text>
        </svg>
      )
    },
    {
      name: 'Garmin',
      svg: (
        <svg className="h-6 w-auto text-gray-500 fill-current group-hover:text-primary-400 transition-colors" viewBox="0 0 120 28">
          <path d="M6 22 L18 6 L30 22 Z M18 9 L26 20 L10 20 Z" />
          <text x="36" y="20" className="font-display font-black tracking-wider text-sm">GARMIN</text>
        </svg>
      )
    },
    {
      name: 'Google Fit',
      svg: (
        <svg className="h-6 w-auto text-gray-500 fill-current group-hover:text-primary-400 transition-colors" viewBox="0 0 120 28">
          <path d="M12 4 L22 14 L12 24 L2 14 Z" stroke="currentColor" strokeWidth="3" fill="none" />
          <text x="32" y="20" className="font-display font-black tracking-wider text-sm">Google Fit</text>
        </svg>
      )
    },
    {
      name: 'WHOOP',
      svg: (
        <svg className="h-6 w-auto text-gray-500 fill-current group-hover:text-primary-400 transition-colors" viewBox="0 0 120 28">
          <text x="10" y="20" className="font-display font-black italic tracking-widest text-lg">WHOOP</text>
        </svg>
      )
    },
    {
      name: 'Apple Health',
      svg: (
        <svg className="h-6 w-auto text-gray-500 fill-current group-hover:text-primary-400 transition-colors" viewBox="0 0 120 28">
          <path d="M12 5 C8 1 2 4 2 10 C2 16 12 24 12 24 C12 24 22 16 22 10 C22 4 16 1 12 5 Z" />
          <text x="30" y="20" className="font-display font-black tracking-wider text-sm">Apple Health</text>
        </svg>
      )
    },
    {
      name: 'Strava',
      svg: (
        <svg className="h-6 w-auto text-gray-500 fill-current group-hover:text-primary-400 transition-colors" viewBox="0 0 120 28">
          <path d="M6 18 L12 6 L18 18 M13 22 L17 14 L21 22" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="28" y="20" className="font-display font-black tracking-wider text-sm">STRAVA</text>
        </svg>
      )
    }
  ];

  return (
    <section className="py-12 bg-black/60 border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 text-center">
        <span className="font-display font-semibold text-xs uppercase tracking-widest text-gray-500">
          Syncs seamlessly with industry standards
        </span>
      </div>

      <div className="relative flex overflow-x-hidden">
        {/* Left/Right Overlays to blur edge clips */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#030306] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#030306] to-transparent z-10 pointer-events-none"></div>

        {/* Double slide components for seamless infinite CSS scroll */}
        <div className="flex gap-20 shrink-0 animate-marquee hover-pause pr-20">
          {logos.map((logo, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 group cursor-pointer shrink-0"
            >
              {logo.svg}
            </div>
          ))}
        </div>
        
        <div className="flex gap-20 shrink-0 animate-marquee hover-pause pr-20" aria-hidden="true">
          {logos.map((logo, idx) => (
            <div
              key={idx}
              className="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 group cursor-pointer shrink-0"
            >
              {logo.svg}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoCloud;
