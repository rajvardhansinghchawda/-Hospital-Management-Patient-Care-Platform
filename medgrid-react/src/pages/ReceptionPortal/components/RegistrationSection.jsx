import React, { useState } from 'react';
import { getIcon } from '../../../utils/icons';
import { apiFetch } from '../../../utils/auth';

export default function RegistrationSection({ setPortalState, onNavigate }) {
  const [showCredentials, setShowCredentials] = useState(false);
  const [newPatientTarget, setNewPatientTarget] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name = fd.get('fullName');
    const age = fd.get('age');
    const condition = fd.get('condition');
    const wardType = fd.get('wardType');
    
    try {
      const res = await apiFetch(`/api/patients/admit/`, {
        method: 'POST',
        body: JSON.stringify({
          name: name,
          age: parseInt(age),
          condition: condition || 'Stable',
          wardType: wardType || 'general'
        })
      });

      if (res.ok) {
        const data = await res.json();
        setNewPatientTarget(data.patient);
        setShowCredentials(true);
        e.target.reset();
      } else {
        const err = await res.json();
        alert('Admission Failed: ' + (err.detail || 'Unknown error'));
      }
    } catch(err) {
      alert('Network error admitting patient.');
    }
  };

  const handleCredentialsAcknowledge = () => {
    setShowCredentials(false);
    onNavigate('patients'); // Route them to manifest after creation
  };

  return (
    <section className="space-y-12 animate-[fadeIn_0.5s_ease-out]">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-5xl font-black text-[#1B4332] hero-heading italic">Admission Desk</h2>
          <p className="text-gray-400 font-medium">Create a digital node for a new patient in the MedGrid network.</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-16 rounded-[60px] border border-gray-100 shadow-2xl space-y-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#1B4332] opacity-[0.02] rounded-full -mr-32 -mt-32"></div>
          
          <div className="grid md:grid-cols-2 gap-10 relative z-10">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Full Legal Name</label>
              <input type="text" name="fullName" required placeholder="Ex: Johnathan Doe" className="w-full bg-gray-50 p-6 rounded-3xl border-none outline-none font-black text-xl text-[#1B4332] placeholder:text-gray-300 focus:ring-4 focus:ring-green-50 transition-all"/>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Age</label>
                <input type="number" name="age" required className="w-full bg-gray-50 p-6 rounded-3xl border-none outline-none font-black text-xl text-[#1B4332] focus:ring-4 focus:ring-green-50 transition-all"/>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Gender</label>
                <select name="gender" className="w-full bg-gray-50 p-6 rounded-3xl border-none outline-none font-black text-xl text-[#1B4332] cursor-pointer appearance-none focus:ring-4 focus:ring-green-50 transition-all">
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10 relative z-10">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Condition Level</label>
              <select name="condition" required className="w-full bg-gray-50 p-6 rounded-3xl border-none outline-none font-black text-xl text-[#1B4332] cursor-pointer appearance-none focus:ring-4 focus:ring-green-50 transition-all">
                <option value="Stable">Stable</option>
                <option value="Serious">Serious</option>
                <option value="Critical">Critical</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Ward Allocation</label>
              <select name="wardType" required className="w-full bg-gray-50 p-6 rounded-3xl border-none outline-none font-black text-xl text-[#1B4332] cursor-pointer appearance-none focus:ring-4 focus:ring-green-50 transition-all">
                <option value="general">General Ward</option>
                <option value="icu">ICU Unit</option>
                <option value="emergency">Emergency Response</option>
              </select>
            </div>
          </div>

          <div className="pt-10 border-t border-gray-50 relative z-10">
            <button type="submit" className="w-full bg-[#1B4332] text-white py-8 rounded-full font-black text-xl shadow-2xl shadow-green-900/30 hover:-translate-y-2 transition-all">
              INITIALIZE ADMISSION NODE
            </button>
          </div>
        </form>
      </div>

      {/* Credentials Modal */}
      {showCredentials && newPatientTarget && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xl z-[100] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-xl rounded-[60px] shadow-2xl overflow-hidden p-12 text-center space-y-10 animate-[scaleIn_0.3s_ease-out]">
            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-green-500/20 text-white" dangerouslySetInnerHTML={{ __html: getIcon('verified', 48) }}>
            </div>
            <div className="space-y-2">
              <h3 className="text-4xl font-black text-[#1B4332] hero-heading italic">Admission Complete</h3>
              <p className="text-gray-400 font-medium">The patient's digital node has been successfully initialized.</p>
            </div>
            <div className="p-10 bg-gray-50 rounded-[40px] border border-gray-100 space-y-6">
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Unique Patient ID</p>
                <p className="text-3xl font-black text-[#1B4332] tracking-widest mt-2">{newPatientTarget.id}</p>
              </div>
              <div className="pt-6 border-t border-gray-200 grid grid-cols-2 gap-8">
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Pin Access</p>
                  <p className="text-xl font-black text-[#1B4332] mt-1">4928-11</p>
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Allocation</p>
                  <p className="text-xl font-black text-[#1B4332] mt-1">{newPatientTarget.ward_type?.toUpperCase() || ''} Bed {newPatientTarget.bed_number || ''}</p>
                </div>
              </div>
            </div>
            <button 
              onClick={handleCredentialsAcknowledge} 
              className="w-full bg-[#1B4332] text-white py-6 rounded-full font-black shadow-xl hover:-translate-y-1 transition-all uppercase tracking-widest text-xs"
            >
              Acknowledge & Sync
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
