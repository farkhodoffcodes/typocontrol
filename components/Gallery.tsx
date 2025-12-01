import React from 'react';

export const Gallery: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-black text-white pt-32 px-6 flex flex-col items-center animate-fade-in-up">
      <div className="max-w-6xl w-full">
        <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">GALLERY</h2>
        <p className="text-gray-500 mb-16 max-w-xl">
          Visual experiments generated entirely through hardware control.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[300px]">
          {/* Item 1 */}
          <div className="bg-[#111] rounded-3xl p-6 flex items-center justify-center border border-white/5 overflow-hidden group relative">
            <span className="text-[10rem] font-thin group-hover:font-black transition-all duration-700 select-none">a</span>
            <div className="absolute bottom-4 left-6 text-xs text-gray-500 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
              WGT: 100 - 900
            </div>
          </div>
          
          {/* Item 2 - Large Span */}
          <div className="md:col-span-2 bg-[#0a0a0a] rounded-3xl p-6 flex items-center justify-center border border-white/5 overflow-hidden relative group">
             <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
             <span className="text-6xl md:text-8xl font-bold italic tracking-tighter select-none scale-y-150 transform">
               STRETCH
             </span>
          </div>

          {/* Item 3 */}
          <div className="bg-[#111] rounded-3xl p-6 flex items-center justify-center border border-white/5 overflow-hidden group">
             <div className="flex flex-col space-y-[-20px]">
                <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-black/20 select-none">FLOW</span>
                <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-black/20 select-none opacity-50">FLOW</span>
                <span className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-black/20 select-none opacity-25">FLOW</span>
             </div>
          </div>

          {/* Item 4 */}
          <div className="bg-[#1a1a1a] rounded-3xl p-6 flex items-center justify-center border border-white/5 overflow-hidden group">
            <div className="text-4xl font-mono text-center leading-tight select-none">
              {"<Type />"}
              <br/>
              <span className="text-gray-500">{"<Control />"}</span>
            </div>
          </div>
          
           {/* Item 5 */}
           <div className="bg-[#050505] rounded-3xl p-6 flex items-center justify-center border border-white/5 overflow-hidden group">
            <span className="text-[8rem] font-serif italic text-white mix-blend-difference select-none">
              &
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};