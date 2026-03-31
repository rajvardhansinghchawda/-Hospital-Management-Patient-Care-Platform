import React from 'react';
import { getIcon } from '../../../utils/icons';

export default function VerificationsSection({ verifications }) {
  return (
    <div className="h-full overflow-y-auto p-10 space-y-12 animate-fadeIn bg-[#FDFCF7]">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-[#1B4332] hero-heading italic">Facility Audit</h2>
          <p className="text-gray-400 font-medium">Review and approve new hospital nodes entering the grid.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {verifications.map(v => (
          <div key={v.id} className="bg-white p-8 rounded-[48px] border border-gray-100 shadow-sm space-y-8 group hover:shadow-2xl transition-all duration-500">
            <div className="flex justify-between items-start">
              <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-[#1B4332] group-hover:text-white transition-colors"
                   dangerouslySetInnerHTML={{ __html: getIcon('hospital', 28) }} />
              <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full border ${v.status.includes('Missing') ? 'bg-amber-50 text-amber-600 border-amber-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                {v.status}
              </span>
            </div>
            <div>
              <h4 className="text-xl font-black text-gray-900">{v.hospital}</h4>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">{v.city} • {v.type}</p>
            </div>
            <div className="pt-6 border-t border-gray-50 grid grid-cols-2 gap-4">
              <button className="bg-[#1B4332] text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:shadow-xl transition-all cursor-pointer">
                Audit Docs
              </button>
              <button className="bg-gray-50 text-gray-900 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white border border-transparent hover:border-gray-100 transition-all cursor-pointer">
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
