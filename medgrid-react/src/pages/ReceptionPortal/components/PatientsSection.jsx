import React, { useState } from 'react';
import { getIcon } from '../../../utils/icons';

export default function PatientsSection({ state, setPortalState, onNavigate }) {
  const [search, setSearch] = useState('');
  
  // Modal states
  const [activeProfileId, setActiveProfileId] = useState(null);
  const [showConditionModal, setShowConditionModal] = useState(false);
  const [showDischargeModal, setShowDischargeModal] = useState(false);

  const filteredPatients = state.patients.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.id.toLowerCase().includes(search.toLowerCase())
  );

  const activePatient = state.patients.find(p => p.id === activeProfileId);

  const getConditionStyle = (c) => {
    if (c === 'Critical') return 'bg-red-500 text-white shadow-lg shadow-red-500/20';
    if (c === 'Serious') return 'bg-orange-500 text-white';
    if (c === 'Stable') return 'bg-green-500 text-white';
    return 'bg-blue-500 text-white';
  };

  const openProfile = (id) => setActiveProfileId(id);
  const closeProfile = () => setActiveProfileId(null);

  const handleUpdateCondition = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const newCond = fd.get('newCondition');
    const notes = fd.get('conditionNotes');
    const now = "MAR 15, " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setPortalState(prev => {
      const updatedPatients = prev.patients.map(p => {
        if (p.id === activeProfileId) {
          return {
            ...p,
            condition: newCond,
            history: [{ time: now, type: 'Condition', msg: `Condition updated to ${newCond}`, notes }, ...p.history]
          };
        }
        return p;
      });
      return { ...prev, patients: updatedPatients };
    });

    setShowConditionModal(false);
  };

  const handleDischarge = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const reason = fd.get('dischargeReason');

    setPortalState(prev => {
      // Free the bed
      const newBeds = { ...prev.beds };
      for (const ward in newBeds) {
        newBeds[ward] = newBeds[ward].map(b => 
          b.patientId === activeProfileId ? { ...b, status: 'available', patientId: null } : b
        );
      }

      return {
        ...prev,
        patients: prev.patients.filter(p => p.id !== activeProfileId),
        beds: newBeds,
        activity: [
          { id: Date.now(), time: 'Just now', msg: `${activePatient.name} discharged (${reason})`, type: 'ward' },
          ...prev.activity
        ]
      };
    });

    setShowDischargeModal(false);
    setActiveProfileId(null);
  };

  return (
    <section className="space-y-12 animate-[fadeIn_0.5s_ease-out]">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-[#1B4332] hero-heading italic">Active Patient Manifest</h2>
          <p className="text-gray-400 font-medium">Current active nodes in the hospital infrastructure.</p>
        </div>
        <div className="flex gap-4">
          <div className="relative w-80">
            <input 
              type="text" 
              placeholder="SEARCH BY NAME..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white px-8 py-4 rounded-full border border-gray-100 outline-none font-black text-xs uppercase tracking-widest placeholder:text-gray-300 shadow-sm focus:border-green-300 transition-colors"
            />
            <span className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300" dangerouslySetInnerHTML={{ __html: getIcon('verified', 18) }} />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[60px] border border-gray-100 shadow-sm overflow-hidden p-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-4">
            <thead>
              <tr className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                <th className="px-10 pb-4">Digital Identity</th>
                <th className="px-10 pb-4">Current Status</th>
                <th className="px-10 pb-4">Allocation</th>
                <th className="px-10 pb-4 text-right">Operations</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.length > 0 ? filteredPatients.map(p => (
                <tr key={p.id} onClick={() => openProfile(p.id)} className="bg-white border-none group cursor-pointer hover:bg-gray-50 transition-colors rounded-[32px]">
                  <td className="px-10 py-6 rounded-l-[32px] border-y border-l border-gray-50">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-[#1B4332] text-white rounded-2xl flex items-center justify-center font-black text-xl italic shadow-sm group-hover:scale-105 transition-transform">
                        {p.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-black text-[#1B4332]">{p.name}</p>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">ID: {p.id} • {p.age} Y/O</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-10 py-6 border-y border-gray-50">
                    <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${getConditionStyle(p.condition)}`}>
                      {p.condition} HUD ACTIVE
                    </span>
                  </td>
                  <td className="px-10 py-6 border-y border-gray-50">
                    <div>
                      <p className="font-black text-[#1B4332]">{p.bed_number ? `Bed ${p.bed_number}` : 'UNALLOCATED'}</p>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{p.ward.toUpperCase()} HUB</p>
                    </div>
                  </td>
                  <td className="px-10 py-6 rounded-r-[32px] border-y border-r border-gray-50 text-right">
                    <button className="bg-gray-100 px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest group-hover:bg-[#1B4332] group-hover:text-white transition-all shadow-sm">
                      MANAGE NODE
                    </button>
                  </td>
                </tr>
              )) : (
                <tr><td colSpan="4" className="p-20 text-center text-gray-400 italic">No patients found in manifest</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Patient Profile Modal */}
      {activePatient && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[110] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-4xl rounded-[40px] shadow-2xl overflow-hidden animate-[modalScale_0.3s_ease-out]">
            <div className="px-10 py-8 bg-[#1B4332] text-white flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl font-black italic">{activePatient.name.charAt(0)}</div>
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-2xl font-black">{activePatient.name}</h3>
                    <span className="px-3 py-0.5 bg-white/20 rounded-full text-[10px] font-black uppercase tracking-widest">{activePatient.id}</span>
                  </div>
                  <p className="text-white/70 text-sm font-medium">{activePatient.age} Yrs • Admitted: {new Date(activePatient.admitted_at).toLocaleDateString()}</p>
                </div>
              </div>
              <button onClick={closeProfile} className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center font-bold text-white text-xl transition-all">✕</button>
            </div>
            
            <div className="p-10 grid md:grid-cols-3 gap-10 max-h-[70vh] overflow-y-auto custom-scrollbar">
              <div className="md:col-span-2 space-y-10">
                <div>
                  <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 border-b border-gray-50 pb-2">Medical History & Logs</h4>
                  <div className="space-y-4">
                    {activePatient.history.map((h, i) => (
                      <div key={i} className="p-6 bg-gray-50 rounded-3xl border border-gray-100 relative overflow-hidden group">
                        <div className="flex items-center gap-3 mb-2">
                            <span className={`px-2 py-0.5 ${h.type === 'Condition' ? 'bg-orange-600' : 'bg-[#1B4332]'} text-white text-[9px] font-black uppercase rounded`}>{h.type}</span>
                            <p className="text-xs font-bold text-gray-900">{h.msg}</p>
                        </div>
                        {h.notes && <p className="text-xs text-gray-500 italic font-medium">"{h.notes}"</p>}
                        <p className="text-[9px] text-gray-400 font-bold uppercase mt-3">{h.time}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="bg-gray-50 p-6 rounded-3xl space-y-4 border border-gray-100">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Current Location</p>
                  <div>
                      <p className="text-sm font-black text-gray-900">{activePatient.bed_number ? `Bed ${activePatient.bed_number}` : 'PENDING ALLOCATION'}</p>
                      <p className="text-xs text-gray-500 font-medium">{activePatient.ward.toUpperCase()} UNIT</p>
                  </div>
                  <hr className="border-gray-100" />
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Admitted By</p>
                  <p className="text-xs font-bold text-gray-900">{state.hospital.receptionist}</p>
                </div>

                <div className="space-y-3">
                  <button onClick={() => setShowConditionModal(true)} className="w-full py-4 px-6 bg-white border border-gray-200 rounded-2xl text-sm font-black text-gray-900 hover:bg-gray-50 transition-all flex items-center justify-center gap-3">
                    <span dangerouslySetInnerHTML={{ __html: getIcon('logout', 16) }} style={{transform: 'rotate(180deg)'}} /> Update Status
                  </button>
                  <button onClick={() => setShowDischargeModal(true)} className="w-full py-4 px-6 bg-blue-50 text-[#0A6EBD] rounded-2xl text-sm font-black hover:bg-blue-100 transition-all flex items-center justify-center gap-3">
                    <span dangerouslySetInnerHTML={{ __html: getIcon('ward', 16) }} /> Discharge
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Update Condition Modal */}
      {showConditionModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[120] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden animate-[modalScale_0.3s_ease-out]">
            <div className="px-10 py-8 bg-gray-50 flex justify-between items-center border-b border-gray-100">
              <h3 className="text-xl font-black text-gray-900">Update Condition</h3>
              <button onClick={() => setShowConditionModal(false)} className="w-8 h-8 rounded-full hover:bg-gray-200 flex items-center justify-center font-bold text-gray-500">✕</button>
            </div>
            <form onSubmit={handleUpdateCondition} className="p-10 space-y-6">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">New Condition</label>
                <select name="newCondition" defaultValue={activePatient?.condition} required className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-green-600 outline-none font-bold text-xs uppercase cursor-pointer">
                  <option value="Stable">Stable</option>
                  <option value="Serious">Serious</option>
                  <option value="Critical">Critical</option>
                  <option value="Recovering">Recovering</option>
                  <option value="Ready for Discharge">Ready for Discharge</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Clinical Notes</label>
                <textarea name="conditionNotes" rows="4" className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-green-600 outline-none font-medium resize-none"></textarea>
              </div>
              <button type="submit" className="w-full bg-[#1B4332] text-white py-4 rounded-2xl font-bold shadow-xl transition-all">Update Log</button>
            </form>
          </div>
        </div>
      )}

      {/* Patient Discharge Modal */}
      {showDischargeModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[120] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden animate-[modalScale_0.3s_ease-out]">
            <div className="px-10 py-8 bg-red-50 flex justify-between items-center border-b border-red-100">
              <h3 className="text-xl font-black text-red-900">Patient Discharge</h3>
              <button onClick={() => setShowDischargeModal(false)} className="w-8 h-8 rounded-full hover:bg-red-200 flex items-center justify-center font-bold text-red-500">✕</button>
            </div>
            <form onSubmit={handleDischarge} className="p-10 space-y-6">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Reason for Discharge</label>
                <select name="dischargeReason" required className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-red-600 outline-none font-bold text-xs uppercase cursor-pointer">
                  <option>Recovered</option>
                  <option>Transferred</option>
                  <option>Against Medical Advice</option>
                  <option>Deceased</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Final Condition Summary</label>
                <textarea name="dischargeNotes" rows="4" className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:bg-white focus:border-red-600 outline-none font-medium resize-none"></textarea>
              </div>
              <button type="submit" className="w-full bg-red-600 text-white py-4 rounded-2xl font-bold shadow-xl transition-all">Confirm Discharge & Release Bed</button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
