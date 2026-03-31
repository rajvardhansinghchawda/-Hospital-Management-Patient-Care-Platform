import React, { useState } from 'react';

export default function ProfileSection() {
  const [name, setName] = useState('John Doe');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [bloodGroup, setBloodGroup] = useState('A +ve');
  const [city, setCity] = useState('New Delhi, India');
  const [emName, setEmName] = useState('Jane Doe');
  const [emPhone, setEmPhone] = useState('+91 88888 77777');

  const handleSave = () => {
    alert('Profile information updated successfully.');
  };

  return (
    <section className="portal-section active space-y-8">
      <div className="max-w-3xl mx-auto glass-section p-10">
        <div className="flex flex-col md:flex-row gap-10 items-start">
          <div className="avatar-upload-container shrink-0">
            <img src="https://i.pravatar.cc/150?u=patient" alt="Profile" className="w-full h-full rounded-full border-4 border-white shadow-xl object-cover" />
            <div className="avatar-upload-overlay">
              <span className="text-xs font-bold">CHANGE PHOTO</span>
            </div>
          </div>
          <div className="flex-1 w-full space-y-8">
            <div>
              <h2 className="text-3xl font-black text-[#1B4332] mb-1">Personal Health Profile</h2>
              <p className="text-gray-400 text-sm font-medium">Manage your security settings and emergency contacts.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Full Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full p-4 bg-black/5 rounded-2xl border-none text-sm font-bold text-[#1B4332] focus:ring-2 ring-emerald-100 transition-all outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Primary Contact</label>
                <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-4 bg-black/5 rounded-2xl border-none text-sm font-bold text-[#1B4332] outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Blood Group</label>
                <select value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} className="w-full p-4 bg-black/5 rounded-2xl border-none text-sm font-bold text-[#1B4332] outline-none">
                  {['A +ve', 'O +ve', 'B +ve', 'AB -ve'].map((bg) => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Residential City</label>
                <input type="text" value={city} onChange={(e) => setCity(e.target.value)} className="w-full p-4 bg-black/5 rounded-2xl border-none text-sm font-bold text-[#1B4332] outline-none" />
              </div>
            </div>

            <div className="p-6 bg-red-50 rounded-[32px] border border-red-100 space-y-4">
              <h3 className="text-sm font-black text-red-700 uppercase tracking-widest">Emergency SOS Contact</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Contact Name" value={emName} onChange={(e) => setEmName(e.target.value)} className="p-3 bg-white rounded-xl border-none text-xs font-bold text-red-900 outline-none" />
                <input type="text" placeholder="Contact Phone" value={emPhone} onChange={(e) => setEmPhone(e.target.value)} className="p-3 bg-white rounded-xl border-none text-xs font-bold text-red-900 outline-none" />
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button onClick={handleSave} className="flex-1 bg-[#1B4332] text-white p-4 rounded-2xl font-bold shadow-lg hover:shadow-emerald-900/20 active:scale-95 transition-all">Update Information</button>
              <button className="px-8 py-4 bg-white border border-black/5 text-gray-400 rounded-2xl font-bold hover:text-red-500 hover:bg-red-50 transition-all">Reset Password</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
