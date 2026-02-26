
import React from 'react';

export const Logo = () => (
  <div className="flex flex-col items-center justify-center p-2 bg-white/50 rounded-lg backdrop-blur-sm">
    <div className="relative flex items-center justify-center mb-1">
      {/* Green Swoosh (Simplified with border) */}
      <div className="absolute inset-0 border-t-4 border-l-4 border-emerald-500 rounded-tl-full w-full h-full -translate-x-1 -translate-y-1 opacity-80"></div>
      
      {/* NL Text */}
      <div className="flex relative z-10 leading-none">
        <span className="text-5xl font-bold text-emerald-600 tracking-tighter" style={{ fontFamily: 'sans-serif' }}>N</span>
        <span className="text-5xl font-bold text-purple-700 tracking-tighter -ml-1 mt-2" style={{ fontFamily: 'sans-serif' }}>L</span>
      </div>
    </div>
    
    {/* Josephine's */}
    <div className="text-purple-800 font-bold text-xl font-serif leading-none -mt-2 mb-1">
      Josephine's
    </div>
    
    {/* Tagline 1 */}
    <div className="text-emerald-600 font-bold text-[0.65rem] uppercase tracking-tight leading-tight text-center">
      Furnished Apartments & <br/> Boiled Food Kitchen
    </div>
  </div>
);
