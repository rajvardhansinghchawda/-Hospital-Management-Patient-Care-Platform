import React, { useState, useEffect } from 'react';
import { Auth } from '../../utils/auth';
import { getIcon } from '../../utils/icons';
import DashboardSection from './components/DashboardSection';
import StaffSection from './components/StaffSection';
import SettingsSection from './components/SettingsSection';

export default function AdminPortal() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const user = Auth.user || { name: 'Admin User', role: 'admin' };

  useEffect(() => {
    Auth.checkAccess('admin');
    window.scrollTo(0, 0);
  }, []);

  const hospitalId = user.hospital;

  const handleLogout = () => {
    Auth.logout();
    window.location.href = '/signin';
  };

  const menuItems = [
    { id: 'dashboard', label: 'Executive Hub', icon: 'stats' },
    { id: 'staff', label: 'Staffing Control', icon: 'user' },
    { id: 'settings', label: 'Core Settings', icon: 'settings' }
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-[#FDFCF7] font-sans">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-100 flex flex-col z-50 shrink-0">
        <div className="p-8 pb-12 flex items-center gap-3">
          <div className="w-10 h-10 bg-[#2D6A4F] rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-xl">+</span>
          </div>
          <span className="text-2xl font-black text-[#1B4332]">MedGrid</span>
        </div>

        <nav className="flex-1 space-y-1 px-4">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-4 rounded-xl text-sm font-bold transition-all group ${
                activeSection === item.id 
                  ? 'bg-gray-900 text-white shadow-lg' 
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <span 
                className={`group-hover:scale-110 transition-transform ${activeSection === item.id ? 'text-white' : ''}`} 
                dangerouslySetInnerHTML={{ __html: getIcon(item.icon, 18) }} 
              />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-8 border-t border-gray-50">
          <div className="flex items-center gap-3 mb-6 p-3 bg-gray-50 rounded-2xl">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold uppercase">
              {user.name ? user.name.charAt(0) : 'A'}
            </div>
            <div className="flex-1 min-w-0 text-left">
              <p className="text-xs font-black text-gray-900 truncate">{user.name}</p>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{user.role}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout} 
            className="w-full flex items-center justify-center gap-2 py-3 text-red-500 font-bold text-xs uppercase hover:bg-red-50 rounded-xl transition-all"
          >
            <span dangerouslySetInnerHTML={{ __html: getIcon('logout', 14) }} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-[#FDFCF7]/85 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-10 shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-black text-[#1B4332] hero-heading italic">
              {menuItems.find(i => i.id === activeSection)?.label}
            </h1>
            <span className="px-3 py-1 bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest rounded-full border border-green-100">
              Analytics Live
            </span>
          </div>
          <div className="flex items-center gap-4">
               <button className="bg-gray-900 text-white px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-black transition-all">Export (CSV)</button>
               <button className="bg-white border border-gray-100 px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-gray-50 transition-all">Date Range</button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-10 space-y-10" id="main-content">
          {activeSection === 'dashboard' && <DashboardSection hospitalId={hospitalId} />}
          {activeSection === 'staff' && <StaffSection hospitalId={hospitalId} />}
          {activeSection === 'settings' && <SettingsSection user={user} />}
        </div>
      </main>
    </div>
  );
}
