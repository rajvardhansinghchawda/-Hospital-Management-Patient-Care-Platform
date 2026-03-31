import React from 'react';

export default function EmergencySOS() {
  const handleSOS = () => {
    alert('🚨 EMERGENCY SOS TRIGGERED 🚨\nDispatching nearest available ALS unit to your location.\nMedical history shared with responders.');
  };

  return (
    <button onClick={handleSOS} className="sos-btn fixed bottom-8 right-8 z-[60] w-20 h-20 bg-red-600 text-white rounded-full shadow-2xl shadow-red-900/40 flex flex-col items-center justify-center gap-1 hover:scale-110 transition-transform">
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
      <span className="text-[10px] font-black uppercase tracking-tighter">SOS</span>
    </button>
  );
}
