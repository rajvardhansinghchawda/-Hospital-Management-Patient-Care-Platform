import React from 'react';

/* Trust Logos Marquee */
const logoItems = [
  { icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />, label: 'HIPAA Compliant' },
  { icon: <><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>, label: 'SOC 2 Type II' },
  { icon: <polyline points="20 6 9 17 4 12" />, label: 'HL7 FHIR Ready', className: 'text-green-600' },
  { icon: <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><line x1="12" y1="22" x2="12" y2="12" /><path d="M9 12h6" /><path d="M12 9v6" /></>, label: 'NABH Certified' },
  { icon: <><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></>, label: 'ISO 27001' },
  { icon: <><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6 a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /><line x1="12" y1="11" x2="12" y2="17" /><line x1="9" y1="14" x2="15" y2="14" /></>, label: 'GDPR Ready' },
  { icon: <><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94 a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></>, label: '99.99% Uptime SLA', className: 'text-amber-500' },
];

function LogoSet({ keyPrefix }) {
  return logoItems.map((item, i) => (
    <div key={`${keyPrefix}-${i}`} className={`logo-item ${item.className || ''}`}>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {item.icon}
      </svg>
      <span className="font-bold text-sm tracking-widest uppercase">{item.label}</span>
    </div>
  ));
}

export function TrustLogos() {
  return (
    <section className="bg-white/60 backdrop-blur border-y border-black/5 py-8">
      <div className="max-w-[1440px] mx-auto overflow-hidden relative">
        <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 mb-6">Trusted & compliant with leading standards</p>
        <div className="logo-track-container">
          <div className="logo-track">
            <LogoSet keyPrefix="s1" />
            <LogoSet keyPrefix="s2" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function ResourceMobility() {
  return (
    <section id="resource-mobility" className="reveal py-24 bg-[#FDFCF7]/50 relative overflow-hidden">
      <div className="sky-layer absolute top-20 left-0 w-full opacity-20 pointer-events-none">
        <div className="absolute top-0 left-[10%] w-32 h-12 bg-white rounded-full blur-2xl animate-[float_8s_ease-in-out_infinite]"></div>
        <div className="absolute top-10 left-[60%] w-48 h-16 bg-white rounded-full blur-3xl animate-[float_12s_ease-in-out_infinite_reverse]"></div>
      </div>
      <div className="city-skyline absolute bottom-24 left-0 w-[200%] h-48 opacity-[0.03] pointer-events-none"></div>
      <div className="max-w-[1440px] mx-auto px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 hero-heading uppercase tracking-tight">Inter-Network <span className="text-[#2D6A4F] italic underline decoration-green-200/50 underline-offset-8">Mobility.</span></h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">Watch real-time coordination in action. MedGrid manages seamless patient and equipment transfers across your entire network, reducing critical waiting times.</p>
        </div>
        <div className="relative w-full max-w-5xl mx-auto h-[400px] flex flex-col justify-end pb-8">
          <div className="absolute top-20 left-20 status-marker marker-h1">
            <div className="flex items-center gap-2 bg-white/90 backdrop-blur px-4 py-2 rounded-full border border-green-100 shadow-xl shadow-green-900/5">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-black text-[#1B4332] uppercase tracking-[0.2em] status-text">Provider Ready</span>
            </div>
          </div>
          <div className="absolute top-20 right-20 status-marker marker-h2">
            <div className="flex items-center gap-2 bg-white/90 backdrop-blur px-4 py-2 rounded-full border border-blue-100 shadow-xl shadow-blue-900/5">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-black text-[#1B4332] uppercase tracking-[0.2em] status-text">Receiver Awaiting</span>
            </div>
          </div>
          <div className="relative w-full flex items-end justify-between px-10 pb-4">
            <div className="hospital-card w-[240px] text-center z-20 group cursor-default">
              <div className="relative">
                <img src="assets/images/hospital1.png" alt="Hospital 1" className="w-full drop-shadow-2xl mb-4 group-hover:drop-shadow-[0_25px_35px_rgba(74,222,128,0.3)] transition-all" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-green-400/20 rounded-full animate-ping opacity-0 group-hover:opacity-100"></div>
              </div>
              <div className="font-bold text-[#1B4332] text-sm md:text-base">City Regional Hospital</div>
              <div className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mt-1">Resource Provider</div>
            </div>
            <div className="absolute inset-x-0 bottom-4 h-24 pointer-events-none z-30">
              <div className="relative w-full h-full max-w-4xl mx-auto">
                <div className="ambulance-container">
                  <img src="assets/images/ambulance.png" alt="Emergency Ambulance" className="ambulance-sprite" />
                  <div className="siren-pulse"></div>
                </div>
              </div>
            </div>
            <div className="hospital-card w-[240px] text-center z-20 group cursor-default">
              <div className="relative">
                <img src="assets/images/hospital2.png" alt="Hospital 2" className="w-full drop-shadow-2xl mb-4 group-hover:drop-shadow-[0_25px_35px_rgba(96,165,250,0.3)] transition-all" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-blue-400/20 rounded-full animate-ping opacity-0 group-hover:opacity-100"></div>
              </div>
              <div className="font-bold text-[#1B4332] text-sm md:text-base">Westwood Clinical Center</div>
              <div className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mt-1">Resource Receiver</div>
            </div>
          </div>
          <div className="transfer-road-wrapper">
            <div className="transfer-road-premium">
              <div className="road-surface"></div>
              <div className="road-markings"></div>
              <div className="road-glow-strip"></div>
            </div>
          </div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[110%] h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
        </div>
      </div>
    </section>
  );
}
