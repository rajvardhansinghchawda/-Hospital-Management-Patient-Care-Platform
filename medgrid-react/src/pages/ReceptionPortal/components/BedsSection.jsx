import React, { useState } from 'react';
import { getIcon } from '../../../utils/icons';

export default function BedsSection({ state, setPortalState }) {
  const [activeWard, setActiveWard] = useState('general');

  const handleAllocate = (bedId) => {
    // Faking allocation for UI demonstration
    setPortalState(prev => {
      const updatedWard = prev.beds[activeWard].map(b => 
        b.id === bedId ? { ...b, status: 'occupied', patientId: 'PENDING' } : b
      );
      return {
        ...prev,
        beds: { ...prev.beds, [activeWard]: updatedWard },
        activity: [
          { id: Date.now(), time: 'Just now', msg: `Bed ${bedId} locked for upcoming admission`, type: 'ward' },
          ...prev.activity
        ]
      };
    });
  };

  const bedsToRender = state.beds[activeWard] || [];

  return (
    <section className="space-y-12 animate-[fadeIn_0.5s_ease-out]">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-[#1B4332] hero-heading italic">Bed Control Map</h2>
          <p className="text-gray-400 font-medium">Visualizing hospital geometry and resource allocation.</p>
        </div>
        
        <div className="flex bg-white p-2 rounded-[32px] border border-gray-100 shadow-sm">
          {['general', 'icu', 'emergency'].map(ward => (
            <button 
              key={ward}
              onClick={() => setActiveWard(ward)}
              className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                activeWard === ward ? 'bg-[#1B4332] text-white' : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              {ward === 'general' ? 'General Ward' : ward === 'icu' ? 'ICU Units' : 'Emergency'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-8">
        {bedsToRender.map(bed => {
          const isOccupied = bed.is_occupied;
          const patient = isOccupied ? state.patients.find(p => p.id === bed.occupied_by) : null;
          const patientName = patient ? patient.name : 'AVAILABLE';
          
          let cardStyle = 'border-gray-50 hover:border-[#1B4332] bg-white';
          if (isOccupied) cardStyle = 'border-green-100 bg-green-50/30';

          return (
            <div 
              key={bed.id} 
              className={`p-6 rounded-[32px] border-2 transition-all group relative ${cardStyle}`}
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{bed.id}</span>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-white ${isOccupied ? 'bg-green-500' : 'bg-gray-100'}`}>
                   <span dangerouslySetInnerHTML={{ __html: getIcon(isOccupied ? 'verified' : 'ward', 16, isOccupied ? 'text-white' : 'text-gray-300') }} />
                </div>
              </div>

              <p className="font-black text-[#1B4332] truncate" title={patientName}>
                {patientName}
              </p>
              <p className="text-[10px] font-bold text-gray-400 uppercase mt-1">
                {isOccupied ? 'Monitoring' : 'Ready'}
              </p>

              {!isOccupied && (
                <div className="absolute inset-0 bg-[#1B4332]/0 group-hover:bg-[#1B4332]/5 rounded-[30px] transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                     <button onClick={() => handleAllocate(bed.id)} className="bg-[#1B4332] text-white text-[9px] font-black px-4 py-2 rounded-xl hover:scale-105 transition-transform">ALLOCATE</button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
