import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Auth } from '../../../utils/auth';

export default function PortalNavbar({ activeSection, onNavigate }) {
  const user = Auth.user || { name: 'Patient' };
  const navigate = useNavigate();

  const handleLogout = async () => {
    await Auth.logout();
    navigate('/');
  };

  const navItemClass = (section) =>
    activeSection === section
      ? 'nav-item px-5 py-2 rounded-full text-sm font-semibold text-[#1B4332] bg-white shadow-sm transition-all'
      : 'nav-item px-5 py-2 rounded-full text-sm font-semibold text-gray-700 hover:text-[#1B4332] hover:bg-white hover:shadow-sm transition-all';

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-[1440px] z-50 bg-[#FDFCF7]/85 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.06)] px-4 py-3 rounded-full flex items-center justify-between transition-all duration-300">
      <div className="flex items-center gap-3 pl-2">
        <div className="w-10 h-10 bg-[#2D6A4F] rounded-full flex items-center justify-center shadow-lg shadow-[#2D6A4F]/20">
          <span className="text-white font-bold text-lg">+</span>
        </div>
        <span className="text-xl font-bold text-[#1B4332] tracking-tight">
          MedGrid <span className="text-xs opacity-50 font-normal">Patient Portal</span>
        </span>
      </div>

      <div className="hidden lg:flex items-center gap-1 bg-black/5 p-1 rounded-full border border-white/60 shadow-inner">
        <Link to="/" className="px-5 py-2 rounded-full text-sm font-semibold text-gray-700 hover:text-[#1B4332] hover:bg-white hover:shadow-sm transition-all">Home</Link>
        <button onClick={() => onNavigate('home')} className={navItemClass('home')}>Dashboard</button>
        <button onClick={() => onNavigate('search')} className={navItemClass('search')}>Search</button>
        <button onClick={() => onNavigate('bookings')} className={navItemClass('bookings')}>My Bookings</button>
        <button onClick={() => onNavigate('profile')} className={navItemClass('profile')}>Profile</button>
      </div>

      <div className="flex items-center gap-2 pr-1">
        <div className="flex items-center gap-3 px-3 py-1.5 bg-black/5 rounded-full mr-2">
          <div className="w-7 h-7 bg-white rounded-full flex items-center justify-center text-[10px] font-black" id="navInitial">
            {(user.name || 'P')[0].toUpperCase()}
          </div>
          <span className="text-xs font-bold text-[#1B4332]" id="navUserName">{user.name || 'Patient'}</span>
        </div>
        <button onClick={handleLogout} className="bg-gradient-to-r from-red-600 to-red-700 text-white px-5 py-2 rounded-full text-xs font-bold shadow-lg shadow-red-900/10 hover:shadow-red-900/20 hover:-translate-y-0.5 transition-all">
          Sign Out
        </button>
      </div>
    </nav>
  );
}
