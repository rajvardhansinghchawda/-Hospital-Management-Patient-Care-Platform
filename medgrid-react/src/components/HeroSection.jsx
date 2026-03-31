import React from 'react';

export default function HeroSection() {
  return (
    <section id="hero" className="reveal relative overflow-hidden px-8 py-20 max-w-[1440px] mx-auto grid md:grid-cols-2 gap-12 items-center">
      <div className="blob-bg -top-20 -right-20"></div>
      <div>
        <span className="inline-block px-4 py-1 rounded-full bg-[#E9EDC9] text-[#1B4332] text-xs font-bold tracking-widest uppercase mb-6">
          Real-Time Hospital Network
        </span>
        <h1 className="hero-heading text-6xl md:text-7xl leading-tight mb-6">
          Smarter Care. <br />Faster Saves. <br /><span className="hero-accent">For Every Hospital.</span>
        </h1>
        <p className="font-sans text-xl text-gray-500 mb-10 max-w-lg leading-relaxed">
          Coordinate transfers, manage equipment, and sync ICU beds across your entire city in one unified live dashboard.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="bg-[#1B4332] text-white px-8 py-4 rounded-full font-semibold flex items-center gap-2">
            Join MedGrid <span className="text-xl">→</span>
          </button>
          <button className="border border-[#1B4332] text-[#1B4332] px-8 py-4 rounded-full font-semibold">
            How It Works
          </button>
        </div>
        <div className="mt-10 flex items-center gap-3">
          <div className="flex -space-x-3">
            <img src="https://i.pravatar.cc/100?u=1" className="w-10 h-10 rounded-full border-2 border-white" alt="" />
            <img src="https://i.pravatar.cc/100?u=2" className="w-10 h-10 rounded-full border-2 border-white" alt="" />
            <img src="https://i.pravatar.cc/100?u=3" className="w-10 h-10 rounded-full border-2 border-white" alt="" />
          </div>
          <p className="text-sm text-gray-500 font-medium">Trusted by 200+ hospitals nationwide</p>
        </div>
      </div>

      <div className="relative hero-float" style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.15))' }}>
        <img src="assets/images/circle.png" alt="Background Circle"
          className="absolute -z-10 w-[120%] max-w-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-40 blur-3xl saturate-150" />
        <div className="relative overflow-hidden w-[90%] md:w-[85%] mx-auto rounded-2xl drop-shadow-2xl">
          <img src="assets/images/home1.png" alt="MedGrid Dashboard Preview" className="w-full h-auto rounded-2xl relative z-10" />
        </div>
        {/* Floating Badge: Top Left */}
        <div className="absolute top-12 -left-8 md:-left-12 scale-50 md:scale-100 origin-top-left bg-white px-5 py-3 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 z-20 animate-[float_4s_ease-in-out_infinite_reverse]">
          <div className="w-8 h-8 bg-green-50 rounded-full flex items-center justify-center relative">
            <div className="w-2.5 h-2.5 bg-green-500 rounded-full"></div>
            <div className="absolute inset-0 border-2 border-green-400 rounded-full animate-ping opacity-50"></div>
          </div>
          <div>
            <div className="text-sm font-bold text-gray-800">Live Network</div>
            <div className="text-xs text-green-600 font-medium">99.9% Sync</div>
          </div>
        </div>
        {/* Floating Badge: Bottom Left */}
        <div className="absolute bottom-16 -left-4 md:-left-16 scale-50 md:scale-100 origin-bottom-left bg-white/95 backdrop-blur-md p-2.5 pr-6 rounded-full shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-white/60 flex items-center gap-3.5 z-20 animate-[float_5s_ease-in-out_infinite]">
          <div className="relative w-12 h-12">
            <div className="w-12 h-12 rounded-full bg-blue-50 border-2 border-white shadow-sm flex items-center justify-center text-blue-600">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></span>
          </div>
          <div className="flex flex-col justify-center">
            <div className="text-[15px] font-bold text-gray-900 leading-tight">Dr. Amit Kumar</div>
            <div className="text-xs text-green-600 font-bold tracking-wide mt-0.5">Cardiology • Online</div>
          </div>
        </div>
        {/* Floating Badge: Bottom Right */}
        <div className="absolute -bottom-10 -right-2 md:-right-4 scale-50 md:scale-100 origin-bottom-right bg-white p-5 rounded-3xl shadow-2xl border border-gray-100 z-20 animate-[float_6s_ease-in-out_infinite_0.5s] w-64">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-[#FDF8EB] rounded-2xl flex items-center justify-center text-[#B97A1C]">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
              </svg>
            </div>
            <div>
              <div className="text-base font-black text-[#1A2518]">AMB-02 en route</div>
              <div className="text-sm font-medium text-[#B97A1C]">ETA 8 min → H1</div>
            </div>
          </div>
          <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="w-3/4 h-full bg-[#1B8D5E] rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
