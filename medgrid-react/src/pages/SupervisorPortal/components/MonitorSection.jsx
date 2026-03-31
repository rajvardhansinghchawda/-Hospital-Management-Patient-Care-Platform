import React from 'react';
import { getIcon } from '../../../utils/icons';

export default function MonitorSection({ data }) {
  return (
    <div className="flex h-full animate-fadeIn transition-all">
      {/* Left Column: Activity Feed */}
      <div className="flex-1 overflow-y-auto p-10 space-y-8 bg-[#FDFCF7]">
        <div className="flex justify-between items-end">
          <h2 className="text-3xl font-black text-[#1B4332] hero-heading italic">Live Resource Feed</h2>
          <div className="flex gap-3">
            <select className="bg-white border border-gray-100 px-4 py-2 rounded-xl text-xs font-bold text-gray-500 outline-none cursor-pointer">
              <option>All Events</option>
              <option>Admissions Only</option>
              <option>Transfers Only</option>
            </select>
          </div>
        </div>

        <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
          <div className="divide-y divide-gray-50">
            {data.events.map(event => {
              const isAnomaly = event.analyzed?.risk && event.analyzed.risk !== 'low';
              return (
                <div key={event.id} className={`p-8 transition-all flex justify-between items-center group ${isAnomaly ? 'bg-red-50/50' : 'hover:bg-gray-50/50'}`}>
                  <div className="flex gap-6 items-center capitalize">
                    <div className={`w-12 h-12 rounded-2xl ${isAnomaly ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-500'} flex items-center justify-center group-hover:scale-110 transition-transform`} 
                         dangerouslySetInnerHTML={{ __html: getIcon(isAnomaly ? 'alert' : 'record', 24) }} />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-[10px] font-black ${isAnomaly ? 'text-red-600' : 'text-blue-600'} uppercase tracking-widest`}>{event.hospital}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{event.timestamp}</span>
                        {isAnomaly && <span className="px-2 py-0.5 bg-red-600 text-white text-[8px] font-black rounded-md ml-2">AI FLAG: {event.analyzed.risk.toUpperCase()}</span>}
                      </div>
                      <p className="text-sm font-bold text-gray-900">{event.action}</p>
                      {isAnomaly && <p className="text-[10px] font-black text-red-600 mt-1 uppercase tracking-tighter">Logic: {event.analyzed.reason}</p>}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-6 py-3 bg-gray-900 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:shadow-xl hover:-translate-y-1 transition-all">Verify</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right Column: AI Alerts & verification */}
      <div className="w-[450px] border-l border-gray-100 bg-white overflow-y-auto p-8 space-y-10 shrink-0">
        <section>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight">AI Insights & Alerts</h3>
            <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{data.alerts.length}</span>
          </div>
          <div className="space-y-4">
            {data.alerts.length === 0 ? (
              <p className="text-xs text-center text-gray-400 py-10">No anomalies detected in the last 24h.</p>
            ) : (
              data.alerts.slice(0, 5).map(alert => (
                <div key={alert.id} className={`p-6 rounded-3xl shadow-lg border space-y-3 animate-scaleIn ${alert.severity === 'critical' ? 'border-red-100 bg-red-50' : 'border-amber-100 bg-amber-50'}`} style={{ borderLeftWidth: '4px', borderLeftColor: alert.severity === 'critical' ? '#EF4444' : '#F59E0B' }}>
                  <div className="flex justify-between items-start">
                      <span className={`text-[10px] font-black uppercase tracking-widest ${alert.severity === 'critical' ? 'text-red-600' : 'text-amber-600'}`}>LIVE ANOMALY</span>
                      <span className="text-[9px] font-bold text-gray-400 uppercase">{alert.timestamp}</span>
                  </div>
                  <p className="text-xs font-black text-gray-900 leading-relaxed">{alert.desc}</p>
                  <p className={`text-[9px] font-black uppercase tracking-widest p-2 rounded-lg ${alert.severity === 'critical' ? 'text-red-500 bg-red-100/50' : 'text-amber-600 bg-amber-100/50'}`}>at {alert.hospital}</p>
                </div>
              ))
            )}
          </div>
        </section>

        <section>
          <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight mb-6">Verification Tools</h3>
          <div className="space-y-4">
            <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Audit Patient Record</p>
              <div className="flex gap-2">
                <input type="text" placeholder="Patient ID..." className="flex-1 bg-white border border-gray-200 px-4 py-3 rounded-xl text-xs outline-none focus:border-blue-600 transition-all" />
                <button className="bg-[#0A6EBD] text-white px-4 py-3 rounded-xl text-xs font-bold hover:bg-blue-700 transition-all cursor-pointer">Search</button>
              </div>
            </div>
            
            <div className="bg-[#1B4332] p-8 rounded-[32px] text-white relative overflow-hidden group cursor-pointer hover:shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-125 transition-all"></div>
              <h4 className="text-sm font-bold mb-2">Emergency Broadcast</h4>
              <p className="text-xs text-green-100 mb-6 relative z-10">Directly notify all network admins about system-wide issues.</p>
              <button className="w-full bg-white text-[#1B4332] py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-green-50 transition-all relative z-10">
                Broadcast Alert
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
