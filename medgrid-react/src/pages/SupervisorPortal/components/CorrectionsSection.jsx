import React, { useState } from 'react';
import { hospitals } from '../data';

export default function CorrectionsSection({ monitorData, setMonitorData, user }) {
  const [formData, setFormData] = useState({
    hospital: hospitals[0],
    type: 'bed',
    detail: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newCorrection = {
      id: 'C' + Math.floor(Math.random() * 1000),
      hospital: formData.hospital,
      type: formData.type,
      detail: formData.detail,
      auditor: user.name,
      date: 'Just now'
    };

    setMonitorData(prev => ({
      ...prev,
      corrections: [newCorrection, ...prev.corrections]
    }));

    setFormData({ ...formData, detail: '' });
    alert('AUDIT SUCCESS: System data has been overridden with audited values.');
  };

  return (
    <div className="h-full overflow-y-auto p-10 space-y-12 animate-fadeIn bg-[#FDFCF7]">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-[#1B4332] hero-heading italic">Correction Console</h2>
          <p className="text-gray-400 font-medium">Override system data after physical on-site verification.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_400px] gap-12">
        <div className="space-y-8">
          <div className="bg-white p-12 rounded-[56px] border border-gray-100 shadow-xl space-y-10">
            <h3 className="text-2xl font-black text-[#1B4332] italic">Initialize Correction</h3>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Target Entity</label>
                  <select name="hospital" value={formData.hospital} onChange={handleChange} className="w-full bg-gray-50 p-6 rounded-3xl border-none outline-none font-black text-lg text-[#1B4332] appearance-none cursor-pointer">
                    {hospitals.map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Resource Type</label>
                  <select name="type" value={formData.type} onChange={handleChange} className="w-full bg-gray-50 p-6 rounded-3xl border-none outline-none font-black text-lg text-[#1B4332] appearance-none cursor-pointer">
                    <option value="bed">Bed Status</option>
                    <option value="equipment">Equipment Stock</option>
                    <option value="patient">Patient Record</option>
                  </select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Correction Detail (Proposed Value)</label>
                <textarea name="detail" value={formData.detail} onChange={handleChange} required rows="4" className="w-full bg-gray-50 p-6 rounded-3xl border-none outline-none font-medium text-lg text-[#1B4332] placeholder:text-gray-300" placeholder="Describe the physical reality observed..."></textarea>
              </div>
              <button type="submit" className="w-full bg-[#1B4332] text-white py-8 rounded-full font-black text-xl shadow-2xl shadow-green-900/30 hover:-translate-y-2 transition-transform cursor-pointer">
                  PUSH AUDITED CHANGE
              </button>
            </form>
          </div>
        </div>

        <div className="space-y-8">
          <h3 className="text-2xl font-black text-[#1B4332] italic">Audit Log</h3>
          <div className="space-y-4">
            {monitorData.corrections.map(c => (
              <div key={c.id} className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm space-y-3 animate-scaleIn">
                <div className="flex justify-between items-start">
                    <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{c.hospital}</span>
                    <span className="text-[9px] font-bold text-gray-400 uppercase">{c.date}</span>
                </div>
                <p className="text-xs font-bold text-gray-900">{c.detail}</p>
                <div className="flex items-center gap-2 pt-2 text-[9px] font-black text-gray-400 uppercase tracking-widest">
                    <span>Audited By: {c.auditor}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <span>ID: {c.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
