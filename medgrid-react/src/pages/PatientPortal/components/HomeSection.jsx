import React from 'react';

export default function HomeSection({ hospitals, onNavigate, onOpenProfile, onOpenWizard }) {
  // Best recommendation (max ICU beds)
  const bestAIHospital = [...hospitals].sort((a,b) => b.icu - a.icu)[0];

  return (
    <section className="portal-section active space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2">
          <h1 className="text-5xl font-black text-[#1B4332] tracking-tight leading-tight hero-heading italic">
            Hello, <span className="text-green-600 underline decoration-green-200 underline-offset-8">Patient</span>
          </h1>
          <p className="text-gray-500 font-medium text-lg">Your healthcare command center is ready.</p>
        </div>
        <div className="flex items-center gap-4 px-6 py-3 bg-white rounded-[24px] shadow-sm border border-black/5 hover:border-black/10 transition-all group">
          <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center group-hover:bg-blue-100 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
          </div>
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Current Location</p>
            <span className="text-sm font-bold text-gray-700">Vasant Kunj, New Delhi</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <button onClick={() => onNavigate('search')} className="bg-white p-10 rounded-[40px] text-left border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
          <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-green-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
          <div className="w-16 h-16 bg-green-50 rounded-[28px] flex items-center justify-center mb-8 shadow-inner group-hover:bg-green-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1B4332" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-white transition-colors"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><line x1="12" y1="22" x2="12" y2="12" /><path d="M9 12h6" /><path d="M12 9v6" /></svg>
          </div>
          <h3 className="text-2xl font-black text-[#1B4332] mb-3">Find Hospital</h3>
          <p className="text-gray-500 font-medium leading-relaxed">Search live bed counts, specialists, and facilities in real-time.</p>
        </button>

        <button onClick={onOpenWizard} className="bg-white p-10 rounded-[40px] text-left border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
          <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-red-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
          <div className="w-16 h-16 bg-red-50 rounded-[28px] flex items-center justify-center mb-8 shadow-inner group-hover:bg-red-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-white transition-colors"><path d="M10 10H6" /><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11 a1 1 0 0 0 1 1h2" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684 -.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539 -3.076A1 1 0 0 0 16.382 8H14" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></svg>
          </div>
          <h3 className="text-2xl font-black text-[#1B4332] mb-3">Book Ambulance</h3>
          <p className="text-gray-500 font-medium leading-relaxed">Emergency transport with AI-guided route optimization.</p>
        </button>

        <button onClick={() => onNavigate('bookings')} className="bg-white p-10 rounded-[40px] text-left border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
          <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-blue-50 rounded-full opacity-50 group-hover:scale-150 transition-transform duration-700"></div>
          <div className="w-16 h-16 bg-blue-50 rounded-[28px] flex items-center justify-center mb-8 shadow-inner group-hover:bg-blue-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-white transition-colors"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6 a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /><line x1="12" y1="11" x2="12" y2="17" /><line x1="9" y1="14" x2="15" y2="14" /></svg>
          </div>
          <h3 className="text-2xl font-black text-[#1B4332] mb-3">My Experience</h3>
          <p className="text-gray-500 font-medium leading-relaxed">Access your medical history, bookings, and health tags.</p>
        </button>
      </div>

      <div className="bg-gradient-to-br from-[#1B4332] to-[#081C15] rounded-[48px] p-12 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
            <path fill="#FFFFFF" d="M44.7,-76.4C58.1,-69.2,69.2,-58.1,76.4,-44.7C83.7,-31.3,87.1,-15.6,85.2,-0.2C83.3,15.2,76.1,30.4,66.8,43.4C57.5,56.4,46.1,67.2,32.7,74.1C19.3,81,3.9,84,-11.1,81.9C-26.1,79.8,-40.7,72.6,-53,63.1C-65.3,53.6,-75.3,41.8,-80.7,28.2C-86.1,14.6,-86.9,-0.8,-83.4,-15.1C-79.9,-29.4,-72.1,-42.6,-61.4,-51.7C-50.7,-60.8,-37.1,-65.8,-24.1,-73.4C-11.1,-81,1.3,-91.2,14.7,-91.2C28.1,-91.2,44.7,-76.4,44.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </div>
        
        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full border border-white/20 text-xs font-black uppercase tracking-widest backdrop-blur-md">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              AI Capacity Radar Active
            </span>
            <h2 className="text-4xl lg:text-5xl font-black leading-tight hero-heading italic">Smart Health Assistant</h2>
            <p className="text-green-100/70 text-lg max-w-xl font-medium">Based on real-time capacity and your coordinates, we recommend {bestAIHospital?.name} for critical emergencies.</p>
            
            {bestAIHospital && (
              <div className="mt-8 p-8 bg-white/5 rounded-[32px] border border-white/10 backdrop-blur-md flex items-center justify-between">
                  <div className="flex items-center gap-6">
                      <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-400"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><line x1="12" y1="22" x2="12" y2="12"></line><path d="M9 12h6"></path><path d="M12 9v6"></path></svg>
                      </div>
                      <div>
                          <p className="text-[10px] font-black text-green-300 uppercase tracking-widest">Network Recommendation</p>
                          <h4 className="text-xl font-black">{bestAIHospital.name}</h4>
                      </div>
                  </div>
                  <button onClick={() => onOpenProfile(bestAIHospital.id)} className="px-6 py-3 bg-green-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-green-700 transition-colors">Details</button>
              </div>
            )}
          </div>
          <div className="w-full lg:w-80 bg-white/10 rounded-[40px] border border-white/20 backdrop-blur-xl p-8 text-center space-y-6 transition-transform hover:scale-105">
            <div className="w-24 h-24 bg-white/5 mx-auto rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-green-300">Matching Quality</p>
              <p className="text-3xl font-black">98.2% Accuracy</p>
            </div>
            <button onClick={() => onNavigate('search')} className="w-full bg-white text-[#1B4332] py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:shadow-2xl transition-all">Explore Network</button>
          </div>
        </div>
      </div>
    </section>
  );
}
