import React, { useEffect, useRef } from 'react';

export function FeaturesSection() {
  return (
    <section id="features" className="reveal max-w-[1440px] mx-auto px-8 py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#E9EDC9]/20 to-transparent pointer-events-none"></div>
      <div className="text-center mb-20 relative z-10">
        <h2 className="text-5xl md:text-6xl font-black mb-6 hero-heading">A Unified <span className="hero-accent">Command Center</span></h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">Eliminate phone tag and spreadsheets. MedGrid provides a single, breathtakingly fast source of truth for city-wide medical resource coordination.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 auto-rows-[320px] relative z-10">
        {/* Large Card - Map */}
        <div className="md:col-span-2 md:row-span-2 p-10 rounded-[32px] border border-black/5 bg-white hover:border-green-200 hover:shadow-[0_20px_80px_-20px_rgba(34,197,94,0.2)] transition-all duration-700 overflow-hidden relative group">
          <div className="absolute inset-0 bg-[#F8FAF9] z-0"></div>
          <div className="absolute top-1/2 left-1/2 w-[150%] h-[150%] -translate-x-1/2 -translate-y-1/2 opacity-30 z-0 bg-[radial-gradient(circle_at_center,_transparent_20%,_#F8FAF9_70%),_repeating-linear-gradient(rgba(34,197,94,0.2)_0_1px,_transparent_1px_100%),_repeating-linear-gradient(90deg,rgba(34,197,94,0.2)_0_1px,_transparent_1px_100%)] bg-[size:100%_100%,_24px_24px,_24px_24px] group-hover:scale-110 group-hover:opacity-50 transition-all duration-1000"></div>
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div>
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-md border border-gray-100 group-hover:-translate-y-2 transition-transform duration-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="icon-primary"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
              </div>
              <h3 className="text-3xl font-black mb-4 tracking-tight hero-heading">Live City-Wide Map</h3>
              <p className="text-gray-600 leading-relaxed max-w-sm text-lg">Visualize bed availability and active ambulance fleet locations across the entire network in real-time, down to the second.</p>
            </div>
            <div className="w-full h-56 bg-white/40 backdrop-blur-xl rounded-2xl border border-white shadow-[0_8px_30px_rgba(0,0,0,0.04)] mt-8 relative overflow-hidden flex items-center justify-center group-hover:bg-white/70 group-hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-500">
              <div className="absolute w-72 h-72 border border-green-200/50 rounded-full"></div>
              <div className="absolute w-44 h-44 border border-green-300/50 rounded-full"></div>
              <div className="absolute w-20 h-20 border border-green-400/50 rounded-full"></div>
              <div className="absolute w-2 h-2 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,1)]"></div>
              <div className="radar-sweep"></div>
              <div className="absolute top-[25%] left-[30%] w-3 h-3 bg-red-500 rounded-full shadow-[0_0_15px_rgba(239,68,68,0.8)] animate-pulse"></div>
              <div className="absolute top-[65%] left-[75%] w-3 h-3 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.8)] animate-pulse delay-300"></div>
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur px-3 py-2 rounded-xl border border-white/50 shadow flex items-center gap-2 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-bold text-gray-800">AMB-02: 3 min away</span>
              </div>
            </div>
          </div>
        </div>
        {/* Small Card - Smart Match */}
        <div className="md:col-span-1 p-8 rounded-[32px] border border-black/5 bg-white hover:border-blue-200 hover:shadow-[0_20px_80px_-20px_rgba(59,130,246,0.2)] transition-all duration-700 relative overflow-hidden group flex flex-col justify-between">
          <div className="relative z-10">
            <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 text-2xl shadow-sm border border-blue-100 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14 a2 2 0 0 1 2 2z" /></svg>
            </div>
            <h3 className="text-2xl font-bold mb-3 hero-heading">Smart Match</h3>
            <p className="text-[15px] text-gray-500 leading-relaxed pr-4">AI routing matches patients with the nearest available specialist instantly.</p>
          </div>
          <div className="relative h-20 w-full mt-6 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-between px-4 overflow-hidden group-hover:bg-blue-50/50 transition-colors">
            <img src="https://i.pravatar.cc/100?u=patient" className="w-10 h-10 rounded-full border border-white shadow z-10" alt="" />
            <svg className="absolute inset-0 w-full h-full text-blue-300 group-hover:text-blue-500 transition-colors" preserveAspectRatio="none">
              <path d="M 40,40 Q 100,20 160,40" fill="none" stroke="currentColor" strokeWidth="2" className="animate-dash" />
            </svg>
            <div className="w-10 h-10 rounded-full bg-white border border-blue-200 flex items-center justify-center text-blue-600 z-10 shadow">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><line x1="12" y1="22" x2="12" y2="12" /><path d="M9 12h6" /><path d="M12 9v6" /></svg>
            </div>
          </div>
        </div>
        {/* Small Card - Marketplace */}
        <div className="md:col-span-1 p-8 rounded-[32px] border border-black/5 bg-white hover:border-amber-200 hover:shadow-[0_20px_80px_-20px_rgba(245,158,11,0.2)] transition-all duration-700 relative overflow-hidden group flex flex-col justify-between">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-gradient-to-br from-amber-100/60 to-transparent rounded-full blur-3xl opacity-50 group-hover:scale-150 transition-transform duration-1000"></div>
          <div className="relative z-10">
            <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6 text-2xl shadow-sm border border-amber-100 group-hover:-translate-y-2 transition-all duration-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6 a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /><line x1="12" y1="11" x2="12" y2="17" /><line x1="9" y1="14" x2="15" y2="14" /></svg>
            </div>
            <h3 className="text-2xl font-bold mb-3 hero-heading">Marketplace</h3>
            <p className="text-[15px] text-gray-500 leading-relaxed pr-4">Request or lend life-saving equipment between partnered hospitals.</p>
          </div>
          <div className="relative h-24 w-full mt-6 overflow-hidden flex flex-col gap-3 mask-fade-y">
            <div className="flex gap-2 animate-[scroll_10s_linear_infinite] group-hover:[animation-duration:5s]">
              <span className="bg-amber-50 text-amber-700 text-xs font-bold px-4 py-2 rounded-xl whitespace-nowrap border border-amber-100 shadow-sm">Ventilator</span>
              <span className="bg-white text-gray-600 text-xs font-bold px-4 py-2 rounded-xl whitespace-nowrap border border-gray-200 shadow-sm">Defibrillator</span>
              <span className="bg-amber-50 text-amber-700 text-xs font-bold px-4 py-2 rounded-xl whitespace-nowrap border border-amber-100 shadow-sm">Ventilator</span>
            </div>
            <div className="flex gap-2 justify-end animate-[scroll_12s_linear_infinite_reverse] group-hover:[animation-duration:8s]">
              <span className="bg-white text-gray-600 text-xs font-bold px-4 py-2 rounded-xl whitespace-nowrap border border-gray-200 shadow-sm">MRI Time</span>
              <span className="bg-rose-50 text-rose-700 text-xs font-bold px-4 py-2 rounded-xl whitespace-nowrap border border-rose-100 shadow-sm">Blood Units</span>
              <span className="bg-white text-gray-600 text-xs font-bold px-4 py-2 rounded-xl whitespace-nowrap border border-gray-200 shadow-sm">MRI Time</span>
            </div>
          </div>
        </div>
        {/* Wide Card - Alerts */}
        <div className="md:col-span-2 p-10 rounded-[32px] border border-[#2D6A4F] bg-[#1B4332] text-white hover:shadow-[0_20px_80px_-20px_rgba(27,67,50,0.5)] hover:-translate-y-1 transition-all duration-700 relative overflow-hidden group">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-500/10 rounded-full blur-3xl group-hover:bg-red-500/20 group-hover:scale-125 transition-all duration-1000"></div>
          <div className="absolute right-12 md:right-32 top-1/2 -translate-y-1/2 opacity-30 group-hover:opacity-100 transition-opacity duration-500">
            <div className="w-48 h-48 border border-red-500/40 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
            <div className="w-24 h-24 border border-red-500/60 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite_0.5s]"></div>
          </div>
          <div className="relative z-10 flex flex-col justify-between h-full w-full md:w-2/3">
            <div>
              <div className="w-16 h-16 bg-white/10 text-red-400 rounded-2xl flex items-center justify-center text-3xl backdrop-blur-md border border-white/10 mb-8 group-hover:rotate-12 group-hover:bg-red-500/20 transition-all duration-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="icon-emergency"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94 a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
              </div>
              <h3 className="text-4xl font-black mb-4 text-white hero-heading">Critical Mass Alerts</h3>
              <p className="text-[#E9EDC9] text-xl leading-relaxed mix-blend-luminosity opacity-90 max-w-sm">Trigger network-wide alerts overriding silent modes on all staff devices instantly.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="reveal bg-white py-24 px-8 border-y border-black/5">
      <div className="max-w-[1440px] mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div className="relative z-10 pr-0 md:pr-10">
          <h2 className="text-4xl md:text-5xl font-black mb-16 hero-heading leading-tight">From Setup to Live in <span className="text-[#2D6A4F] italic">Days, Not Months.</span></h2>
          <div className="space-y-10 relative before:content-[''] before:absolute before:left-[23px] before:top-4 before:bottom-4 before:w-[2px] before:bg-gradient-to-b before:from-green-200 before:via-green-100 before:to-transparent">
            {[
              { n: 1, title: 'Connect your hospital', desc: 'Integrate with your existing EMR/EHR system via our secure, zero-trust, HIPAA-compliant API bridge.', active: true },
              { n: 2, title: 'Sync resources live', desc: 'Bed counts, ICU availability, and ventilator status update dynamically. Absolutely no manual data entry required.' },
              { n: 3, title: 'Coordinate the network', desc: 'Instantly visualize which nearby facilities can immediately safely accept your patient or provide the needed medical device.' },
              { n: 4, title: 'Measure the impact', desc: 'Access deep-dive analytical reports detailing exact time saved, operational cost reductions, and ultimately, lives impacted.' },
            ].map(step => (
              <div key={step.n} className="flex gap-6 group relative">
                <div className={`flex-none w-12 h-12 rounded-full bg-white border-2 ${step.active ? 'border-green-200 text-green-700 shadow-[0_0_15px_rgba(187,247,208,0.5)]' : 'border-gray-200 text-gray-400'} flex items-center justify-center font-bold text-lg group-hover:scale-110 group-hover:border-green-400 group-hover:text-green-700 group-hover:bg-green-50 group-hover:shadow-[0_0_15px_rgba(187,247,208,0.5)] transition-all duration-300 z-10 relative`}>
                  {step.n}
                </div>
                <div className={`${step.n === 4 ? 'pt-2 pb-0' : 'pt-2 pb-4'} group-hover:-translate-y-1 transition-transform duration-300`}>
                  <h4 className="text-2xl font-bold mb-2 text-gray-900 group-hover:text-[#1B4332] transition-colors">{step.title}</h4>
                  <p className="text-gray-500 leading-relaxed text-[15px]">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative card-stack-container w-full max-w-lg mx-auto md:max-w-none mt-10 md:mt-0">
          <div className="absolute inset-0 bg-[#E9EDC9] rounded-3xl rotate-3 scale-105 shadow-inner"></div>
          {/* Card 1 */}
          <div className="stacked-card bg-[#1B4332] p-8 rounded-3xl border border-white/10 text-white">
            <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
              <span className="font-medium italic opacity-80">Step 01: Connect EMR</span>
              <div className="w-3 h-3 bg-blue-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(96,165,250,0.5)]"></div>
            </div>
            <div className="space-y-4">
              <div className="h-4 bg-white/10 rounded w-3/4"></div>
              <div className="h-4 bg-white/10 rounded w-1/2"></div>
              <div className="h-20 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center text-white/50 text-xs italic tracking-widest uppercase mt-6">[ HL7 FHIR Handshake ]</div>
            </div>
          </div>
          {/* Card 2 */}
          <div className="stacked-card bg-[#1B4332] p-8 rounded-3xl border border-white/10 text-white">
            <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
              <span className="font-medium italic opacity-80">Step 02: Resource Sync</span>
              <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(74,222,128,0.5)]"></div>
            </div>
            <div className="space-y-4">
              <div className="h-4 bg-white/10 rounded w-2/3"></div>
              <div className="h-4 bg-white/10 rounded w-4/5"></div>
              <div className="h-20 bg-white/5 rounded-xl border border-white/10 flex flex-col items-center justify-center gap-3 mt-6">
                <span className="text-white/50 text-xs italic tracking-widest uppercase">[ API Connection Established ]</span>
                <div className="flex gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full delay-75"></span>
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full delay-150"></span>
                </div>
              </div>
            </div>
          </div>
          {/* Card 3 */}
          <div className="stacked-card bg-[#1B4332] p-8 rounded-3xl border border-white/10 text-white">
            <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
              <span className="font-medium italic opacity-80">Step 03: Network Match</span>
              <div className="w-3 h-3 bg-amber-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(251,191,36,0.5)]"></div>
            </div>
            <div className="space-y-4 mt-6">
              <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/10">
                <span className="text-white/70 text-sm">Patient Transport</span>
                <span className="text-amber-400 text-xs font-bold tracking-widest uppercase flex items-center gap-2"><span className="w-2 h-2 bg-amber-400 rounded-full"></span>Matched</span>
              </div>
              <div className="flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/10">
                <span className="text-white/70 text-sm">ICU Bed (H1)</span>
                <span className="text-amber-400 text-xs font-bold tracking-widest uppercase flex items-center gap-2"><span className="w-2 h-2 bg-amber-400 rounded-full"></span>Reserved</span>
              </div>
            </div>
          </div>
          {/* Card 4 */}
          <div className="stacked-card bg-[#1B4332] p-8 rounded-3xl border border-white/10 text-white">
            <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
              <span className="font-medium italic opacity-80">Step 04: Analytics &amp; Impact</span>
              <div className="w-3 h-3 bg-purple-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(192,132,252,0.5)]"></div>
            </div>
            <div className="flex items-end gap-3 h-28 mt-4 pt-6 border-t border-transparent">
              <div className="flex-1 bg-white/10 rounded-t-lg h-[30%] hover:h-[40%] transition-all"></div>
              <div className="flex-1 bg-white/10 rounded-t-lg h-[50%] hover:h-[60%] transition-all"></div>
              <div className="flex-1 bg-white/10 rounded-t-lg h-[40%] hover:h-[50%] transition-all"></div>
              <div className="flex-1 bg-purple-400/60 rounded-t-lg h-full relative">
                <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-purple-300 text-xs font-bold whitespace-nowrap bg-purple-900/50 px-2 py-1 rounded">+42% Saved</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ImpactSection() {
  const counterRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseFloat(counter.getAttribute('data-target'));
          const speed = parseInt(counter.getAttribute('data-speed')) || 2000;
          const isFloat = counter.classList.contains('float-counter');
          let startTimestamp = null;
          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / speed, 1);
            const easeOut = 1 - Math.pow(1 - progress, 4);
            const current = easeOut * target;
            if (isFloat) { counter.innerText = current.toFixed(1); }
            else { counter.innerText = Math.floor(current); }
            if (progress < 1) { window.requestAnimationFrame(step); }
            else { counter.innerText = isFloat ? target.toFixed(1) : target; }
          };
          window.requestAnimationFrame(step);
          observer.unobserve(counter);
        }
      });
    }, { threshold: 0.5 });

    counterRefs.current.forEach(el => { if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const stats = [
    { target: 42, icon: <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><line x1="12" y1="22" x2="12" y2="12" /><path d="M9 12h6" /><path d="M12 9v6" /></>, suffix: '%', label: 'Space Optimized', desc: 'Increase in effective ICU capacity across top-tier partner networks.', color: 'green' },
    { target: 18, icon: <><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></>, suffix: <span className="text-4xl text-white/50">m</span>, label: 'Time Saved', desc: 'Average reduction in critical patient door-to-door transfer times.', color: 'blue' },
    { target: 2.4, isFloat: true, icon: <><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></>, prefix: <span className="text-5xl text-white/50">$</span>, suffix: <span className="text-4xl tracking-normal text-white/50">M</span>, label: 'Cost Reduced', desc: 'Annual savings via shared equipment marketplaces preventing rentals.', color: 'amber' },
    { target: 99.9, isFloat: true, icon: <><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94 a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></>, suffix: <span className="text-4xl text-white/50">%</span>, label: 'Accuracy & Uptime', desc: 'Zero-trust architecture ensuring live, reliable data 24/7/365.', color: 'purple' },
  ];

  return (
    <section id="impact" className="reveal bg-[#1B4332] text-white py-32 px-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[30%] -right-[10%] w-[70%] h-[70%] bg-green-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-[30%] -left-[10%] w-[60%] h-[60%] bg-blue-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-30"></div>
      </div>
      <div className="max-w-[1440px] mx-auto relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-4xl md:text-6xl font-black mb-6 hero-heading">System-Wide <span className="text-green-400 italic font-light">Impact.</span></h2>
          <p className="text-[#E9EDC9] text-xl opacity-80 max-w-2xl mx-auto leading-relaxed">Real numbers from our network of 200+ hospitals optimizing their operations with MedGrid.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className={`relative group p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden hover:-translate-y-2 transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(${stat.color === 'green' ? '74,222,128' : stat.color === 'blue' ? '96,165,250' : stat.color === 'amber' ? '251,191,36' : '192,132,252'},0.2)]`}>
              <div className={`absolute inset-0 bg-gradient-to-br from-${stat.color}-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              <div className="relative z-10">
                <div className={`w-12 h-12 bg-${stat.color}-500/20 rounded-2xl flex items-center justify-center mb-6 border border-${stat.color}-500/30 text-${stat.color}-400 group-hover:scale-110 transition-transform`}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{stat.icon}</svg>
                </div>
                <div className={`text-6xl md:text-7xl font-black mb-2 tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-white/60 group-hover:from-${stat.color}-200 group-hover:to-${stat.color}-400 transition-colors`}>
                  {stat.prefix}
                  <span ref={el => counterRefs.current[i] = el} className={`anim-counter ${stat.isFloat ? 'float-counter' : ''}`} data-target={stat.target} data-speed="1500">0</span>
                  {typeof stat.suffix === 'string' ? stat.suffix : stat.suffix}
                </div>
                <div className={`text-sm font-bold tracking-[0.2em] uppercase text-${stat.color}-300 mb-3`}>{stat.label}</div>
                <p className="text-white/60 text-sm leading-relaxed">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
