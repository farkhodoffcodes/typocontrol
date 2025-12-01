import React from 'react';
import { Device } from './Device';

export const Hero: React.FC = () => {
  return (
    <div className="relative w-full min-h-screen flex flex-col items-center justify-center pt-24 md:pt-32 overflow-hidden bg-black selection:bg-white/20">
      
      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center w-full max-w-7xl px-4">
        
        {/* Top Label */}
        <h3 className="text-gray-500 font-medium tracking-[0.2em] text-xs mb-8 uppercase animate-fade-in-up">
          Design Smoothly
        </h3>

        {/* Main Headline & Device Cluster */}
        <div className="relative w-full flex flex-col items-center">
          {/* Top Text */}
          <h1 className="text-5xl md:text-8xl lg:text-[10rem] font-bold text-white tracking-tighter uppercase mb-0 z-20 mix-blend-difference leading-none">
            Control Your
          </h1>
          
          {/* Device - Centered and Overlapping */}
          {/* The device sits at z-50 to pop out over the text below */}
          <div className="relative z-50 my-[-40px] md:my-[-120px] scale-[0.85] md:scale-100 origin-center pointer-events-auto">
             <Device />
          </div>

          {/* Bottom Text - Tucked behind the bottom of the device visually but structurally below */}
          {/* Added negative margin top to pull it up behind the device */}
          <h1 className="text-5xl md:text-8xl lg:text-[10rem] font-bold text-[#333] tracking-tighter uppercase mt-0 z-10 leading-none">
            Typography
          </h1>
        </div>

        {/* Footer CTA */}
        <div className="mt-16 md:mt-24 relative z-30">
          <button className="bg-white hover:bg-gray-200 text-black text-sm font-bold py-4 px-12 rounded-full transition-all duration-300 transform hover:scale-105 shadow-[0_0_30px_rgba(255,255,255,0.15)] tracking-widest uppercase">
            Pre Order Now
          </button>
        </div>

      </div>
    </div>
  );
};