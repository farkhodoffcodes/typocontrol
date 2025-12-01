import React, { useState, useRef } from 'react';
import { Knob } from './Knob';

export const Device: React.FC = () => {
  // State for typography controls
  const [weight, setWeight] = useState(800); // 100 - 900
  const [width, setWidth] = useState(100);   // 50 - 150 (%)
  const [slant, setSlant] = useState(0);     // -20 - 0 (degrees)

  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !glowRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate rotation (max 10 degrees for subtle realism)
    const rotateX = ((y - centerY) / centerY) * -10; 
    const rotateY = ((x - centerX) / centerX) * 10;

    // Apply 3D rotation
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    
    // Move glow effect based on mouse position
    glowRef.current.style.backgroundImage = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.15) 0%, transparent 60%)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current || !glowRef.current) return;
    
    // Reset position
    cardRef.current.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    glowRef.current.style.backgroundImage = 'none';
  };

  return (
    <div 
      className="relative z-50 p-4 md:p-10" // Padding ensures rotation doesn't clip
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        ref={cardRef}
        className="relative w-[340px] md:w-[380px] h-[480px] bg-[#121212] rounded-[3rem] flex flex-col items-center overflow-hidden transition-transform duration-100 ease-out will-change-transform"
        style={{
          boxShadow: '0 50px 100px -20px rgba(0, 0, 0, 0.7), inset 0 0 0 1px rgba(255,255,255,0.1)',
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Dynamic Glow Overlay */}
        <div ref={glowRef} className="absolute inset-0 pointer-events-none z-50 mix-blend-overlay transition-opacity duration-300 w-full h-full"></div>

        {/* Side Button Detail (Volume/Power simulation) - Parallax effect */}
        <div className="absolute right-[-4px] top-32 w-2 h-12 bg-[#333] rounded-r-md border-l border-black" style={{ transform: 'translateZ(-10px)' }}></div>
        <div className="absolute right-[-4px] top-48 w-2 h-8 bg-[#d4a675] rounded-r-md border-l border-black shadow-[0_0_10px_rgba(212,166,117,0.2)]" style={{ transform: 'translateZ(-10px)' }}></div>

        {/* Screen Area */}
        <div className="w-full h-[55%] bg-black relative flex items-center justify-center p-8 overflow-hidden rounded-t-[2.5rem]">
          {/* Screen Glare/Reflection */}
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-white/5 to-transparent pointer-events-none z-20"></div>
          
          {/* Pixel Grid Overlay */}
          <div className="absolute inset-0 z-10 opacity-30 pixel-grid pointer-events-none"></div>

          {/* The Content: Typography 'a' */}
          <div 
            className="text-white relative z-0 transition-all duration-75 text-[12rem] leading-none"
            style={{ 
              fontWeight: Math.round(weight),
              fontStretch: `${Math.round(width)}%`,
              transform: `scaleX(${width / 100}) skewX(${slant}deg)`,
              fontFamily: "'Inter', sans-serif",
            }}
          >
            a
          </div>
          
          {/* Screen Labels (Decoration) */}
          <div className="absolute top-6 right-6 text-[8px] text-gray-600 font-mono tracking-widest border border-gray-800 px-2 py-0.5 rounded">
            SERIF / SANS
          </div>
        </div>

        {/* Control Panel Area */}
        <div className="w-full h-[45%] bg-gradient-to-b from-[#1a1a1a] to-[#121212] flex flex-col justify-end pb-10 px-8 rounded-b-[3rem] relative z-10 border-t border-white/5">
          
          {/* Subtle screw details */}
          <div className="absolute top-4 left-6 w-2 h-2 rounded-full bg-[#0a0a0a] shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)]"></div>
          <div className="absolute top-4 right-6 w-2 h-2 rounded-full bg-[#0a0a0a] shadow-[inset_0_1px_2px_rgba(255,255,255,0.05)]"></div>

          {/* Knobs Container */}
          <div className="flex justify-between items-end w-full px-2">
            <Knob 
              label="Weight" 
              value={weight} 
              min={100} 
              max={900} 
              onChange={setWeight} 
            />
            <Knob 
              label="Width" 
              value={width} 
              min={50} 
              max={150} 
              onChange={setWidth} 
            />
            <Knob 
              label="Slant" 
              value={slant} 
              min={-20} 
              max={20} 
              onChange={setSlant} 
            />
          </div>

          {/* Bottom Speaker/Mic Holes */}
          <div className="flex justify-center gap-3 mt-10 opacity-50">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-black shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};