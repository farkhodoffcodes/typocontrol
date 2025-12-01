import React from 'react';

export const Specs: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-black text-white pt-32 px-6 flex flex-col items-center animate-fade-in-up">
      <div className="max-w-4xl w-full">
        <h2 className="text-4xl md:text-6xl font-bold mb-16 tracking-tighter">SPECIFICATIONS</h2>
        
        <div className="border-t border-white/10">
          {[
            { label: "Dimensions", value: "124mm x 124mm x 22mm" },
            { label: "Weight", value: "312g" },
            { label: "Material", value: "CNC Anodized Aluminum 6063" },
            { label: "Display", value: "3.2\" Monochrome OLED (256x256)" },
            { label: "Processor", value: "ARM Cortex-M4 120MHz" },
            { label: "Connectivity", value: "USB-C, Bluetooth 5.0 LE" },
            { label: "Battery", value: "2400mAh Li-ion (48h usage)" },
            { label: "Compatibility", value: "macOS 12+, Windows 10+, iPadOS 15+" },
            { label: "In the Box", value: "Controller, Braided USB-C Cable, Manual" },
          ].map((spec, i) => (
            <div key={i} className="flex flex-col md:flex-row py-6 border-b border-white/10 group hover:bg-white/5 px-4 transition-colors">
              <span className="w-full md:w-1/3 text-gray-500 font-mono text-sm uppercase tracking-widest pt-1">
                {spec.label}
              </span>
              <span className="w-full md:w-2/3 text-xl font-medium mt-2 md:mt-0">
                {spec.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};