import React from 'react';

export const Support: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-black text-white pt-32 px-6 flex flex-col items-center animate-fade-in-up">
      <div className="max-w-3xl w-full">
        <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">SUPPORT</h2>
        <p className="text-gray-500 mb-12">
          Frequently asked questions and troubleshooting.
        </p>

        <div className="space-y-4">
          {[
            { q: "How do I connect to my computer?", a: "Connect via the included USB-C cable for plug-and-play functionality, or hold the side button for 3 seconds to enter Bluetooth pairing mode." },
            { q: "Which software is supported?", a: "The device works natively with Figma, Adobe Creative Cloud (Illustrator, Photoshop, InDesign), and Sketch via our background utility app." },
            { q: "Can I customize the knob sensitivity?", a: "Yes. You can adjust the sensitivity curves and rotation direction for each knob through the desktop companion software." },
            { q: "Is there a warranty?", a: "We offer a 2-year limited warranty covering manufacturing defects and hardware failures." },
          ].map((item, i) => (
            <div key={i} className="bg-[#111] rounded-2xl p-8 border border-white/5">
              <h3 className="text-lg font-bold mb-3 text-white">{item.q}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 p-8 bg-[#1a1a1a] rounded-3xl text-center border border-gray-800">
          <h3 className="text-xl font-bold mb-2">Still need help?</h3>
          <p className="text-gray-500 mb-6 text-sm">Our engineering team is available Mon-Fri.</p>
          <a href="mailto:support@example.com" className="inline-block bg-white text-black px-6 py-3 rounded-full font-bold text-sm hover:bg-gray-200 transition-colors">
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
};