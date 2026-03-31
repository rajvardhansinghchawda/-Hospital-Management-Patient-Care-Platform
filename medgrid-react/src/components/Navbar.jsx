import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Auth } from '../utils/auth';

export default function Navbar({ onOpenSignIn }) {
  const [user, setUser] = useState(Auth.user);

  useEffect(() => {
    const check = () => setUser(Auth.user);
    window.addEventListener('storage', check);
    return () => window.removeEventListener('storage', check);
  }, []);

  const handleLogout = async () => {
    await Auth.logout();
    setUser(null);
    window.location.reload();
  };

  return (
    <nav id="navbar"
      className="fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-[1440px] z-50 bg-[#FDFCF7]/85 backdrop-blur-xl border border-white/50 shadow-[0_8px_30px_rgb(0,0,0,0.06)] px-4 py-3 rounded-full flex items-center justify-between transition-all duration-300">
      <div className="flex items-center gap-3 pl-2">
        <div className="w-10 h-10 bg-[#2D6A4F] rounded-full flex items-center justify-center shadow-lg shadow-[#2D6A4F]/20">
          <span className="text-white font-bold text-lg">+</span>
        </div>
        <span className="text-xl font-bold text-[#1B4332] tracking-tight">MedGrid</span>
      </div>
      <div className="hidden lg:flex items-center gap-1 bg-black/5 p-1 rounded-full border border-white/60 shadow-inner">
        <a href="#resource-mobility" className="px-5 py-2 rounded-full text-sm font-semibold text-gray-700 hover:text-[#1B4332] hover:bg-white hover:shadow-sm transition-all">Network</a>
        <Link to="/about" className="px-5 py-2 rounded-full text-sm font-semibold text-gray-700 hover:text-[#1B4332] hover:bg-white hover:shadow-sm transition-all">About</Link>
        <a href="#features" className="px-5 py-2 rounded-full text-sm font-semibold text-gray-700 hover:text-[#1B4332] hover:bg-white hover:shadow-sm transition-all">Features</a>
        <a href="#how-it-works" className="px-5 py-2 rounded-full text-sm font-semibold text-gray-700 hover:text-[#1B4332] hover:bg-white hover:shadow-sm transition-all">How it works</a>
        <a href="#testimonials" className="px-5 py-2 rounded-full text-sm font-semibold text-gray-700 hover:text-[#1B4332] hover:bg-white hover:shadow-sm transition-all">Testimonials</a>
        <a href="#pricing" className="px-5 py-2 rounded-full text-sm font-semibold text-gray-700 hover:text-[#1B4332] hover:bg-white hover:shadow-sm transition-all">Pricing</a>
        <a href="#faq" className="px-5 py-2 rounded-full text-sm font-semibold text-gray-700 hover:text-[#1B4332] hover:bg-white hover:shadow-sm transition-all">FAQ</a>
      </div>
      <div className="flex items-center gap-2 pr-1" id="authNav">
        {!user ? (
          <div id="guestNav" className="flex items-center gap-2">
            <Link to="/signin" id="signInBtn"
              className="text-sm font-bold text-gray-700 hover:text-[#1B4332] px-4 py-2.5 rounded-full hover:bg-black/5 transition-colors">Sign in</Link>
            <Link to="/signup"
              className="bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white px-7 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-[#1B4332]/25 hover:shadow-[#1B4332]/40 hover:-translate-y-0.5 transition-all">
              Request demo
            </Link>
          </div>
        ) : (
          <div id="userNav" className="flex items-center gap-4">
            <div className="flex items-center gap-3 px-4 py-2 bg-green-50 rounded-full border border-green-100">
              <div className="w-7 h-7 bg-[#1B4332] rounded-full flex items-center justify-center text-white text-[10px] font-black"
                id="userInitial">{(user.name || 'U').charAt(0).toUpperCase()}</div>
              <span className="text-sm font-bold text-[#1B4332]" id="userNameDisplay">{user.name || 'User'}</span>
            </div>
            <a href={Auth.ROUTES[user.role] || '#'} id="dashboardBtn"
              className="bg-gradient-to-r from-[#1B4332] to-[#2D6A4F] text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-[#1B4332]/10 hover:-translate-y-0.5 transition-all">Dashboard</a>
            <button onClick={handleLogout}
              className="text-xs font-bold text-red-500 hover:text-red-600 px-2 transition-colors">Sign Out</button>
          </div>
        )}
      </div>
    </nav>
  );
}
