import React from 'react';

export default function AlertsSection({ alerts }) {
  return (
    <div className="h-full overflow-y-auto p-10 space-y-12 animate-fadeIn bg-[#FDFCF7]">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-[#1B4332] hero-heading italic">Anomaly Archives</h2>
          <p className="text-gray-400 font-medium">Historical record of all AI-flagged inconsistencies.</p>
        </div>
      </div>

      <div className="bg-white rounded-[48px] border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead className="bg-gray-50/50">
            <tr>
              <th className="px-10 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Severity</th>
              <th className="px-10 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Entity / Hospital</th>
              <th className="px-10 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Description</th>
              <th className="px-10 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
              <th className="px-10 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {alerts.map(alert => (
              <tr key={alert.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-10 py-6">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${alert.severity === 'critical' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-amber-50 text-amber-600 border border-amber-100'}`}>
                      {alert.severity}
                  </span>
                </td>
                <td className="px-10 py-6">
                  <p className="text-sm font-bold text-gray-900">{alert.hospital}</p>
                  <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{alert.timestamp}</p>
                </td>
                <td className="px-10 py-6 max-w-md">
                  <p className="text-sm text-gray-600 font-medium">{alert.desc}</p>
                </td>
                <td className="px-10 py-6">
                  <span className="text-xs font-bold text-gray-500">{alert.status}</span>
                </td>
                <td className="px-10 py-6 text-right">
                  <button className="text-[10px] font-black text-blue-600 uppercase tracking-widest hover:text-blue-800 transition-colors cursor-pointer">Resolve</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
