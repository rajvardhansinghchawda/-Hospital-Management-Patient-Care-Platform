import React, { useState, useEffect } from 'react';
import { Auth, apiFetch } from '../../../utils/auth';
import { getIcon } from '../../../utils/icons';

export default function StaffSection({ hospitalId }) {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchStaff = async () => {
    setLoading(true);
    try {
      const res = await apiFetch(`/api/hospitals/${hospitalId}/staff/`);
      if (res.ok) {
        const data = await res.json();
        setStaff(data);
      }
    } catch (e) {
      console.error("Failed to fetch staff:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (hospitalId) fetchStaff();
  }, [hospitalId]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalRole, setModalRole] = useState('supervisor');
  const [credModalOpen, setCredModalOpen] = useState(false);
  const [newCreds, setNewCreds] = useState(null);

  const openStaffModal = (role) => {
    setModalRole(role);
    setIsModalOpen(true);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const formDataObj = Object.fromEntries(formData.entries());
    
    setLoading(true);
    try {
      const result = await Auth.register({
        email: formDataObj.email,
        password: formDataObj.password,
        full_name: formDataObj.name,
        role: modalRole === 'receptionist' ? 'reception' : 'supervisor',
        hospital: hospitalId
      });

      if (result.success) {
        setNewCreds({ email: formDataObj.email, password: formDataObj.password });
        setIsModalOpen(false);
        setCredModalOpen(true);
        fetchStaff(); // Refresh list
      } else {
        alert(result.error);
      }
    } catch (err) {
      alert("Registration failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (userId) => {
    if (!window.confirm("Are you sure you want to deactivate this node?")) return;
    
    try {
      const res = await apiFetch(`/api/users/${userId}/`, { method: 'DELETE' });
      if (res.ok) {
        fetchStaff();
      }
    } catch (e) {
      alert("Failed to deactivate user.");
    }
  };

  return (
    <div className="space-y-12 animate-fadeIn">
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-[#1B4332] hero-heading italic">Staffing Control</h2>
          <p className="text-gray-400 font-medium">Manage hierarchical access for hospital supervisors.</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-10">
        <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-xl space-y-10">
          <div>
            <h3 className="text-2xl font-black text-[#1B4332] italic">Register Supervisor</h3>
            <p className="text-gray-400 text-sm font-medium">Step 2 of the MedGrid Auth Hierarchy.</p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <button onClick={() => openStaffModal('supervisor')} className="p-8 bg-gray-50 rounded-[40px] border border-gray-100 flex flex-col items-center gap-4 group hover:bg-[#1B4332] transition-all cursor-pointer">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-90 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#1B4332]">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/>
                </svg>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-green-200">Management</p>
                <p className="text-lg font-black text-[#1B4332] group-hover:text-white">Create Supervisor</p>
              </div>
            </button>
            <button onClick={() => openStaffModal('receptionist')} className="p-8 bg-gray-50 rounded-[40px] border border-gray-100 flex flex-col items-center gap-4 group hover:bg-[#1B4332] transition-all cursor-pointer">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-90 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#1B4332]">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest group-hover:text-green-200">Operations</p>
                <p className="text-lg font-black text-[#1B4332] group-hover:text-white">Create Receptionist</p>
              </div>
            </button>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm overflow-hidden flex flex-col">
          <h3 className="text-2xl font-black text-[#1B4332] italic mb-8">Management Team</h3>
          <div className="space-y-4 flex-1 overflow-y-auto pr-4">
            {staff.length === 0 ? (
              <div className="text-center py-20 text-gray-400 text-xs font-bold uppercase tracking-widest">No staff nodes registered</div>
            ) : (
              staff.map(s => (
                <div key={s.id || s.email} className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-between group hover:bg-white hover:shadow-xl transition-all duration-500">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm group-hover:bg-[#1B4332] group-hover:text-white transition-colors"
                         dangerouslySetInnerHTML={{ __html: getIcon(s.role === 'supervisor' ? 'verified' : 'ward', 24) }} />
                    <div>
                        <p className="text-lg font-black text-gray-900 leading-tight">{s.name}</p>
                        <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest">{s.email} • {s.role.toUpperCase()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[9px] font-black uppercase tracking-widest rounded-full border border-blue-100">Active Node</span>
                    <button onClick={() => handleRemove(s.id)} className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                            dangerouslySetInnerHTML={{ __html: getIcon('cancelled', 16) }} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Staff modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[110] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-xl rounded-[60px] p-12 space-y-10 animate-scaleIn">
            <div className="text-center space-y-4">
              <h3 className="text-3xl font-black text-[#1B4332] hero-heading italic">
                Initialize {modalRole.charAt(0).toUpperCase() + modalRole.slice(1)} Node
              </h3>
              <p className="text-gray-400 text-sm font-medium">Generate hierarchical credentials for the MedGrid network.</p>
            </div>
            <form onSubmit={handleRegister} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Full Name</label>
                <input type="text" name="name" required className="w-full bg-gray-50 p-6 rounded-3xl border-none outline-none font-black text-lg text-[#1B4332]" placeholder="Ex: Sarah Connor" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Access Email</label>
                <input type="email" name="email" required className="w-full bg-gray-50 p-6 rounded-3xl border-none outline-none font-black text-lg text-[#1B4332]" placeholder="unique-id@hospital.com" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-4">Handover Key</label>
                <input type="password" name="password" required className="w-full bg-gray-50 p-6 rounded-3xl border-none outline-none font-black text-lg text-[#1B4332]" placeholder="••••••••" />
              </div>
              <button type="submit" className="w-full bg-[#1B4332] text-white py-6 rounded-full font-black text-lg shadow-xl hover:-translate-y-1 transition-all">CONFIRM INITIALIZATION</button>
              <button type="button" onClick={() => setIsModalOpen(false)} className="w-full py-4 text-gray-400 font-bold text-xs uppercase tracking-widest hover:text-gray-600 transition-colors">Cancel</button>
            </form>
          </div>
        </div>
      )}

      {/* Credentials Modal */}
      {credModalOpen && newCreds && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-[120] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-md rounded-[40px] p-10 space-y-8 animate-scaleIn">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto" dangerouslySetInnerHTML={{ __html: getIcon('verified', 40) }} />
              <h3 className="text-2xl font-black text-gray-900">Node Initialized</h3>
              <p className="text-gray-400 text-sm font-medium">Please share these credentials with the staff member. This step confirms the auth hierarchy.</p>
            </div>
            <div className="space-y-4">
              <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Email</p>
                <p className="font-bold text-gray-900 break-all">{newCreds.email}</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100">
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Temporary Password</p>
                <p className="font-bold text-gray-900">{newCreds.password}</p>
              </div>
            </div>
            <button onClick={() => setCredModalOpen(false)} className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-black transition-all">
              Handover Complete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
