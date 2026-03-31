import React, { useState } from 'react';

export default function SettingsSection({ user }) {
  const [formData, setFormData] = useState({
    hospitalName: user?.hospitalName || 'City General Hospital',
    category: 'Private',
    totalBeds: '150',
    facilities: {
      icu: true,
      ventilators: true,
      bloodBank: false
    }
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        facilities: { ...prev.facilities, [name]: checked }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('CONFIGURATION SAVED: Hospital node settings have been updated across the grid.');
  };

  return (
    <div className="space-y-12 animate-fadeIn">
      <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-xl space-y-10">
        <h2 className="text-3xl font-black text-[#1B4332] hero-heading italic">Facility Configuration</h2>
        <form onSubmit={handleSubmit} className="grid lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Hospital Identity</label>
              <input type="text" name="hospitalName" value={formData.hospitalName} onChange={handleChange}
                className="w-full bg-gray-50 p-6 rounded-3xl border-none outline-none font-black text-lg text-[#1B4332]" />
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Base Category</label>
                <select name="category" value={formData.category} onChange={handleChange} 
                  className="w-full bg-gray-50 p-6 rounded-3xl border-none outline-none font-black text-lg text-[#1B4332] appearance-none cursor-pointer">
                  <option>Government</option>
                  <option>Private</option>
                  <option>Trust</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Node Status</label>
                <div className="w-full bg-green-50 p-6 rounded-3xl font-black text-lg text-green-600">ACTIVE</div>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Total Bed Capacity</label>
              <input type="number" name="totalBeds" value={formData.totalBeds} onChange={handleChange}
                className="w-full bg-gray-50 p-6 rounded-3xl border-none outline-none font-black text-lg text-[#1B4332]" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Emergency Services</label>
              <div className="flex gap-4 p-4 pl-4">
                <label className="flex items-center gap-2 text-gray-600 font-bold cursor-pointer">
                  <input type="checkbox" name="icu" checked={formData.facilities.icu} onChange={handleChange} className="w-4 h-4 text-green-600" /> ICU
                </label>
                <label className="flex items-center gap-2 text-gray-600 font-bold cursor-pointer">
                  <input type="checkbox" name="ventilators" checked={formData.facilities.ventilators} onChange={handleChange} className="w-4 h-4 text-green-600" /> Ventilators
                </label>
                <label className="flex items-center gap-2 text-gray-600 font-bold cursor-pointer">
                  <input type="checkbox" name="bloodBank" checked={formData.facilities.bloodBank} onChange={handleChange} className="w-4 h-4 text-green-600" /> Blood Bank
                </label>
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 pt-6">
            <button type="submit" className="w-full bg-[#1B4332] text-white py-8 rounded-full font-black text-xl shadow-xl hover:-translate-y-2 transition-transform">SAVE CORE CONFIGURATION</button>
          </div>
        </form>
      </div>
    </div>
  );
}
