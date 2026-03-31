import React from 'react';

export default function HospitalProfile({ hospital, onBack, onBookResource, onOpenWizard }) {
  if (!hospital) return null;

  return (
    <section className="portal-section active space-y-12">
      <button onClick={onBack} className="inline-flex items-center gap-2 text-xs font-black text-gray-400 uppercase tracking-widest hover:text-green-600 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
        Back to Discovery
      </button>

      <div className="grid lg:grid-cols-[1fr_400px] gap-12">
        <div className="space-y-12">
          <div className="bg-white rounded-[48px] overflow-hidden border border-gray-100 shadow-sm">
            <div className="h-80 relative">
              <img src={hospital.image} className="w-full h-full object-cover" alt={hospital.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-12">
                <div className="space-y-2">
                  <span className="px-4 py-1.5 bg-green-600 text-white rounded-full text-[10px] font-black uppercase tracking-widest">{hospital.category}</span>
                  <h1 className="text-5xl font-black text-white hero-heading">{hospital.name}</h1>
                  <p className="text-white/80 font-medium">{hospital.address}</p>
                </div>
              </div>
            </div>
            <div className="p-12 grid grid-cols-3 gap-8">
              <div className="space-y-2">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Live Distance</p>
                <p className="text-2xl font-black text-[#1B4332]">{hospital.dist} KM</p>
              </div>
              <div className="space-y-2 border-x border-gray-50 px-8">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Patient Rating</p>
                <p className="text-2xl font-black text-green-600">{hospital.rating} / 5.0</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Specialization</p>
                <p className="text-2xl font-black text-blue-600">Multispecialty</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-[40px] border border-gray-100 space-y-6">
              <h3 className="text-xl font-black text-[#1B4332]">Treatments Offered</h3>
              <div className="grid grid-cols-1 gap-4">
                {hospital.treatments.map((t, idx) => (
                  <div key={idx} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 bg-green-50 rounded-2xl flex items-center justify-center group-hover:bg-green-600 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-600 group-hover:text-white transition-colors"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                    </div>
                    <span className="font-bold text-gray-700">{t}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white p-10 rounded-[40px] border border-gray-100 space-y-6">
              <h3 className="text-xl font-black text-[#1B4332]">Premium Facilities</h3>
              <div className="flex flex-wrap gap-3">
                {hospital.facilities.map((f, idx) => (
                  <span key={idx} className="px-5 py-2.5 bg-gray-50 border border-gray-100 rounded-2xl text-xs font-bold text-gray-600">{f}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-xl space-y-8 sticky top-32">
            <h3 className="text-2xl font-black text-[#1B4332]">Reserve Resources</h3>
            
            <div className="space-y-6">
              <div onClick={() => onBookResource(hospital.id, 'ICU')} className="p-6 bg-red-50 rounded-3xl border border-red-100 flex justify-between items-center group hover:bg-red-600 transition-all duration-500 cursor-pointer">
                <div>
                  <p className="text-[10px] font-black text-red-600 uppercase tracking-widest group-hover:text-white">Critical Care</p>
                  <h4 className="text-xl font-black text-red-900 group-hover:text-white">ICU Bed</h4>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-red-600 group-hover:text-white">{hospital.icu}</p>
                  <p className="text-[9px] font-bold text-red-900 group-hover:text-white/70">AVAILABLE</p>
                </div>
              </div>

              <div onClick={() => onBookResource(hospital.id, 'General')} className="p-6 bg-blue-50 rounded-3xl border border-blue-100 flex justify-between items-center group hover:bg-blue-600 transition-all duration-500 cursor-pointer">
                <div>
                  <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest group-hover:text-white">General Admission</p>
                  <h4 className="text-xl font-black text-blue-900 group-hover:text-white">Ward Bed</h4>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-blue-600 group-hover:text-white">{hospital.general}</p>
                  <p className="text-[9px] font-bold text-blue-900 group-hover:text-white/70">AVAILABLE</p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-gray-100">
              <button onClick={() => onOpenWizard(hospital.id)} className="w-full bg-[#1B4332] text-white p-6 rounded-3xl font-black shadow-2xl shadow-green-900/20 hover:-translate-y-2 transition-all">
                REQUEST AMBULANCE
              </button>
              <p className="text-center text-[10px] text-gray-400 font-bold mt-4 uppercase tracking-[0.2em]">ETR: 8 - 12 MINUTES</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
