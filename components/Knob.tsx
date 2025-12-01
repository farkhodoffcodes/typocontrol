import React, { useState, useEffect, useRef } from 'react';
import { KnobProps } from '../types';

export const Knob: React.FC<KnobProps> = ({ label, value, min, max, onChange }) => {
  const [isDragging, setIsDragging] = useState(false);
  const knobRef = useRef<HTMLDivElement>(null);
  const startY = useRef<number>(0);
  const startValue = useRef<number>(0);

  // Calculate rotation based on value percentage
  // Map value range to rotation range (-135deg to 135deg)
  const percentage = (value - min) / (max - min);
  const rotation = -135 + (percentage * 270);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startY.current = e.clientY;
    startValue.current = value;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    startY.current = e.touches[0].clientY;
    startValue.current = value;
  };

  useEffect(() => {
    const handleMove = (clientY: number) => {
      if (!isDragging) return;
      
      const sensitivity = 200; // pixels to full range
      const deltaY = startY.current - clientY;
      const deltaValue = (deltaY / sensitivity) * (max - min);
      
      let newValue = startValue.current + deltaValue;
      newValue = Math.max(min, Math.min(max, newValue));
      
      onChange(newValue);
    };

    const onMouseMove = (e: MouseEvent) => handleMove(e.clientY);
    const onTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientY);
    
    const onEnd = () => setIsDragging(false);

    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onEnd);
      window.addEventListener('touchmove', onTouchMove);
      window.addEventListener('touchend', onEnd);
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onEnd);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onEnd);
    };
  }, [isDragging, max, min, onChange]);

  return (
    <div className="flex flex-col items-center gap-3">
      <div 
        className="relative w-16 h-16 rounded-full bg-[#111] shadow-[0_4px_10px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.1)] flex items-center justify-center cursor-ns-resize group"
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        ref={knobRef}
      >
        {/* Outer Ring Detail */}
        <div className="absolute inset-0 rounded-full border border-[#222]"></div>
        
        {/* The Rotating Cap */}
        <div 
          className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1a1a1a] to-[#050505] shadow-[0_2px_5px_rgba(0,0,0,0.8)] relative"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {/* Indicator Dot */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#d4a675] shadow-[0_0_5px_rgba(212,166,117,0.5)]"></div>
        </div>
      </div>
      <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-widest select-none">
        {label}
      </span>
    </div>
  );
};