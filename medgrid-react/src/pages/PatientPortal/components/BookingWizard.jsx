import React, { useState } from 'react';
import { Auth } from '../../../utils/auth';

export default function BookingWizard({ hospitalId, hospitals, onClose, onFinalize }) {
  const [step, setStep] = useState(1);
  const [ambulanceType, setAmbulanceType] = useState('basic');
  const user = Auth.user || { name: 'Patient' };

  const handleNext = () => setStep(2);
  const handleBack = () => setStep(1);
  const handleDispatch = () => {
    onFinalize(hospitalId, ambulanceType);
    setStep(3);
  };

  return (
    <div className="modal-overlay flex active">
      <div className="modal-container max-w-xl bg-white p-8 rounded-[40px] relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-2xl text-gray-400 hover:text-gray-600 leading-none">&times;</button>
        
        {step === 1 && (
          <div className="space-y-8 animate-fadeIn">
            <div className="text-center">
                <span className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 font-black">1</span>
                <h3 className="text-3xl font-black text-[#1B4332] hero-heading italic">Patient Metadata</h3>
                <p className="text-gray-400 font-medium">Please verify your details for the first responders.</p>
            </div>
            <div className="space-y-4">
                <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Full Name</label>
                    <input type="text" defaultValue={user.name} className="w-full bg-transparent font-black text-xl text-[#1B4332] outline-none" />
                </div>
                <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Immediate Condition</label>
                    <select className="w-full bg-transparent font-black text-xl text-[#1B4332] outline-none cursor-pointer">
                        <option>Breathlessness</option>
                        <option>Chest Pain</option>
                        <option>Accident / Trauma</option>
                        <option>Unconscious</option>
                        <option>Other Emergency</option>
                    </select>
                </div>
            </div>
            <button onClick={handleNext} className="w-full bg-[#1B4332] text-white py-6 rounded-3xl font-black shadow-xl hover:-translate-y-1 transition-all">NEXT: SELECT TRANSPORT</button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-fadeIn">
            <div className="text-center">
                <span className="w-12 h-12 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4 font-black">2</span>
                <h3 className="text-3xl font-black text-[#1B4332] hero-heading italic">Select Fleet Unit</h3>
                <p className="text-gray-400 font-medium">Choose based on the patient's critical needs.</p>
            </div>
            <div className="grid grid-cols-1 gap-4">
                <div onClick={() => setAmbulanceType('basic')} className={`p-6 rounded-[32px] border-4 cursor-pointer transition-all ${ambulanceType==='basic' ? 'border-green-600 bg-green-50 shadow-lg' : 'border-gray-100 hover:border-black/10'}`}>
                    <div className="flex justify-between items-center">
                        <div>
                            <h4 className="font-black text-[#1B4332] text-xl">Basic Unit</h4>
                            <p className="text-sm text-gray-500 font-medium">Oxygen + Paramedic + BLS</p>
                        </div>
                        <div className="text-right">
                            <p className="font-black text-green-600">8 MINS</p>
                            <p className="text-[10px] font-black text-gray-400">ESTIMATED</p>
                        </div>
                    </div>
                </div>
                <div onClick={() => setAmbulanceType('icu')} className={`p-6 rounded-[32px] border-4 cursor-pointer transition-all ${ambulanceType==='icu' ? 'border-red-600 bg-red-50 shadow-lg' : 'border-gray-100 hover:border-black/10'}`}>
                    <div className="flex justify-between items-center">
                        <div>
                            <h4 className="font-black text-red-900 text-xl">Advanced ICU</h4>
                            <p className="text-sm text-gray-500 font-medium">Ventilator + Specialist + ALS</p>
                        </div>
                        <div className="text-right">
                            <p className="font-black text-red-600">12 MINS</p>
                            <p className="text-[10px] font-black text-gray-400">ESTIMATED</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex gap-4">
                <button onClick={handleBack} className="flex-1 bg-gray-50 text-gray-400 py-6 rounded-3xl font-black hover:bg-gray-100 transition-all">BACK</button>
                <button onClick={handleDispatch} className="flex-[2] bg-[#1B4332] text-white py-6 rounded-3xl font-black shadow-xl hover:-translate-y-1 transition-all">DISPATCH NOW</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center space-y-8 animate-fadeIn">
            <div className="w-32 h-32 bg-green-500 rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-green-500/20 mt-8">
              <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            </div>
            <div>
                <h3 className="text-4xl font-black text-[#1B4332] hero-heading italic">Dispatch Confirmed</h3>
                <p className="text-gray-500 font-medium mt-2">ID: MG-AMB-{Math.floor(Math.random()*90000 + 10000)} • Unit: {ambulanceType.toUpperCase()}</p>
            </div>
            <div className="p-8 bg-black/[0.02] rounded-[40px] border border-black/5 space-y-6">
                <div className="flex justify-between items-center">
                    <div className="text-left">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Driver</p>
                        <p className="text-xl font-black text-[#1B4332]">Vicky Mehra</p>
                    </div>
                    <div className="w-14 h-14 bg-white rounded-2xl border border-gray-100 flex items-center justify-center shadow-sm">
                      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-600"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                    </div>
                </div>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-[65%] animate-pulse"></div>
                </div>
                <p className="text-xs font-black text-blue-600 uppercase tracking-[0.2em]">65% Path Covered • On the way</p>
            </div>
            <button onClick={onClose} className="w-full py-2 text-gray-400 font-bold hover:text-green-600 transition-colors uppercase tracking-widest text-[10px]">Close Tracking Hub</button>
          </div>
        )}
      </div>
    </div>
  );
}
