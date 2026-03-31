import React from 'react';
import { getIcon } from '../../../utils/icons';

export default function DashboardSection({ state, onNavigate }) {
  const { patients, beds, activity } = state;

  const totalBeds = [...beds.general, ...beds.icu, ...beds.emergency];
  const occupiedBeds = totalBeds.filter(b => b.status === 'occupied').length;
  const occupancyRate = Math.round((occupiedBeds / totalBeds.length) * 100) || 0;
  
  const icuFree = beds.icu.filter(b => b.status === 'available').length;
  const transfersCount = activity.filter(a => a.type === 'transfer' || a.type === 'emergency').length;

  return (
    <section className="space-y-12 animate-[fadeIn_0.5s_ease-out]">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-[#1B4332] hero-heading italic">Morning Summary</h2>
          <p className="text-gray-400 font-medium">Tracking hospital operations for <span className="text-[#1B4332] font-black underline decoration-green-200 underline-offset-4">MARCH 15, 2026</span></p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => onNavigate('registration')} 
            className="bg-[#1B4332] text-white px-8 py-4 rounded-[32px] font-black shadow-2xl shadow-green-900/20 hover:-translate-y-1 transition-all flex items-center gap-3"
          >
            <span dangerouslySetInnerHTML={{ __html: getIcon('patient', 20) }} /> 
            REGISTER PATIENT
          </button>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity" dangerouslySetInnerHTML={{ __html: getIcon('patient', 80) }}></div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Admitted Today</p>
          <h3 className="text-4xl font-black text-[#1B4332]">{patients.length}</h3>
          <p className="text-[10px] font-bold text-green-600 mt-2 flex items-center gap-1">↑ 3 More than yesterday</p>
        </div>
        
        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity" dangerouslySetInnerHTML={{ __html: getIcon('ward', 80) }}></div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Bed Occupancy</p>
          <h3 className="text-4xl font-black text-[#1B4332]">{occupancyRate}%</h3>
          <div className="w-full h-1.5 bg-gray-50 rounded-full mt-4 overflow-hidden">
            <div className="h-full bg-green-600 rounded-full transition-all duration-1000" style={{ width: `${occupancyRate}%` }}></div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity" dangerouslySetInnerHTML={{ __html: getIcon('emergency', 80) }}></div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">ICU Capacity</p>
          <h3 className="text-4xl font-black text-red-600">{icuFree} Free</h3>
          <p className="text-[10px] font-bold text-red-400 mt-2 uppercase tracking-tighter italic">Critical Threshold Reach</p>
        </div>

        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity" dangerouslySetInnerHTML={{ __html: getIcon('ambulance', 80) }}></div>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Pending Transfers</p>
          <h3 className="text-4xl font-black text-blue-600">{transfersCount}</h3>
          <p className="text-[10px] font-bold text-blue-400 mt-2">Awaiting Driver Assignment</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] gap-12">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-black text-[#1B4332] hero-heading italic">Live Activity Hub</h3>
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> SYSTEM SYNCED
            </span>
          </div>
          <div className="bg-white rounded-[48px] border border-gray-100 shadow-sm overflow-hidden min-h-[400px]">
            <div className="divide-y divide-gray-50">
              {activity.length > 0 ? (
                activity.map((item, idx) => (
                  <div key={item.id || idx} className="flex items-center gap-6 p-6 hover:bg-gray-50 transition-colors animate-[slideIn_0.3s_ease-out]">
                    <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center shrink-0">
                      <span className="text-[#1B4332]" dangerouslySetInnerHTML={{ __html: getIcon(item.type === 'emergency' ? 'emergency' : item.type === 'admission' ? 'patient' : 'ward', 20) }} />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-[#1B4332]">{item.msg}</p>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">{item.time}</p>
                    </div>
                    <button className="text-gray-300 hover:text-[#1B4332]">
                      <span dangerouslySetInnerHTML={{ __html: getIcon('chevron-right', 16) }} />
                    </button>
                  </div>
                ))
              ) : (
                <div className="p-10 text-center text-gray-400 italic">No recent activity detected</div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="text-2xl font-black text-[#1B4332] hero-heading italic">Quick Command</h3>
          <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-xl space-y-6 shrink-0">
            <button onClick={() => onNavigate('registration')} className="w-full p-6 bg-gray-50 rounded-3xl flex items-center gap-6 group hover:bg-[#1B4332] transition-all">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-90 transition-transform">
                <span className="text-[#1B4332]" dangerouslySetInnerHTML={{ __html: getIcon('patient', 24) }} />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-green-200">New Patient</p>
                <p className="text-lg font-black text-[#1B4332] group-hover:text-white">Admission Desk</p>
              </div>
            </button>
            <button onClick={() => onNavigate('beds')} className="w-full p-6 bg-gray-50 rounded-3xl flex items-center gap-6 group hover:bg-[#1B4332] transition-all">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-90 transition-transform">
                <span className="text-[#1B4332]" dangerouslySetInnerHTML={{ __html: getIcon('ward', 24) }} />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-green-200">Real-time Map</p>
                <p className="text-lg font-black text-[#1B4332] group-hover:text-white">Bed Management</p>
              </div>
            </button>
            <button onClick={() => onNavigate('transfers')} className="w-full p-6 bg-gray-50 rounded-3xl flex items-center gap-6 group hover:bg-[#1B4332] transition-all">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-90 transition-transform">
                <span className="text-[#1B4332]" dangerouslySetInnerHTML={{ __html: getIcon('ambulance', 24) }} />
              </div>
              <div className="text-left">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-green-200">Inter-Hospital</p>
                <p className="text-lg font-black text-[#1B4332] group-hover:text-white">Transfer Hub</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
