import React from 'react';

export const Contact: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-black text-white pt-32 px-6 flex flex-col items-center animate-fade-in-up">
      <div className="max-w-2xl w-full">
        <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter text-center">GET IN TOUCH</h2>
        <p className="text-gray-500 mb-12 text-center">
          For bulk orders, press inquiries, or general questions.
        </p>

        <form className="space-y-6 bg-[#111] p-8 md:p-12 rounded-[2rem] border border-white/5 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">First Name</label>
              <input type="text" className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-white/40 transition-colors" placeholder="Jane" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Last Name</label>
              <input type="text" className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-white/40 transition-colors" placeholder="Doe" />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Email</label>
            <input type="email" className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-white/40 transition-colors" placeholder="jane@design.com" />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Message</label>
            <textarea rows={5} className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-white/40 transition-colors resize-none" placeholder="How can we help?"></textarea>
          </div>

          <button type="button" className="w-full bg-white text-black font-bold py-5 rounded-xl hover:bg-gray-200 transition-colors tracking-widest uppercase mt-4">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};