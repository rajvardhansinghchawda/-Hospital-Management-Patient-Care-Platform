import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Auth } from '../utils/auth';
import './auth.css';

export default function SignInPage() {
  const [currentRole, setCurrentRole] = useState('patient');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [errorShake, setErrorShake] = useState(false);
  const navigate = useNavigate();

  const handleRoleSwitch = (role) => {
    setCurrentRole(role);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await Auth.signin(email, password, currentRole === 'patient' ? 'patient' : null);

    if (!result.success) {
      setErrorShake(true);
      setTimeout(() => setErrorShake(false), 1500);
      alert(
        result.error === 'Role mismatch'
          ? `This account is not registered as a ${currentRole}.`
          : 'Identity verification failed. Please check your credentials.'
      );
    } else {
      // Redirect based on role
      const user = Auth.user;
      if (user && user.role) {
        window.location.href = Auth.ROUTES[user.role] || '/';
      }
    }
  };

  return (
    <div className="signin-page-body">
      {/* Ambient Background */}
      <div className="auth-blob-bg" style={{ top: '-200px', right: '-200px' }}></div>
      <div className="auth-blob-bg" style={{ bottom: '-200px', left: '-200px' }}></div>

      <div className="pulse-bg">
        <div className="pulse-circle"></div>
        <div className="pulse-circle"></div>
        <div className="pulse-circle"></div>
      </div>

      {/* The Sign In Card */}
      <main className="signin-card">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-[#1B4332] rounded-2xl flex items-center justify-center shadow-xl shadow-green-900/20">
              <span className="text-white text-xl font-bold">+</span>
            </div>
            <span className="text-2xl font-black text-[#1B4332] tracking-tighter">MedGrid</span>
          </div>

          <h1 className="text-4xl font-black text-gray-900 mb-3 hero-heading italic">Access Portal.</h1>
          <p className="text-gray-500 text-sm font-medium">Select your role to enter the network.</p>
        </div>

        {/* Role Switcher */}
        <div className="flex p-1.5 bg-gray-100 rounded-2xl mb-10">
          <button
            type="button"
            onClick={() => handleRoleSwitch('patient')}
            className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${
              currentRole === 'patient'
                ? 'bg-white text-[#1B4332] shadow-sm'
                : 'text-gray-400'
            }`}
          >
            Patient
          </button>
          <button
            type="button"
            onClick={() => handleRoleSwitch('hospital')}
            className={`flex-1 py-3 text-xs font-black uppercase tracking-widest rounded-xl transition-all ${
              currentRole === 'hospital'
                ? 'bg-white text-[#1B4332] shadow-sm'
                : 'text-gray-400'
            }`}
          >
            Hospital
          </button>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="input-wrapper">
            <label className="input-label">Identity</label>
            <div className="relative">
              <input
                type="email"
                required
                placeholder={currentRole === 'patient' ? 'name@email.com' : 'unique-id@medgrid.com'}
                className="input-field"
                style={errorShake ? { borderColor: '#FECACA' } : {}}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <span className="field-icon">📧</span>
            </div>
          </div>

          <div className="input-wrapper">
            <div className="flex justify-between items-center mb-2 px-5">
              <label className="text-[0.7rem] font-black text-gray-500 uppercase tracking-widest">Access Key</label>
              <a href="#" className="text-[0.7rem] font-bold text-[#1B4332] hover:underline uppercase tracking-tight">Forgot?</a>
            </div>
            <div className="relative">
              <input
                type="password"
                required
                placeholder="••••••••"
                className="input-field"
                style={errorShake ? { borderColor: '#FECACA' } : {}}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span className="field-icon">🔒</span>
            </div>
          </div>

          <div className="flex items-center justify-between py-2 px-5 mb-4">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative w-6 h-6 border-2 border-gray-200 rounded-xl group-hover:border-[#1B4332] transition-colors overflow-hidden">
                <input
                  type="checkbox"
                  className="peer absolute inset-0 opacity-0 cursor-pointer"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <div className="absolute inset-0 bg-[#1B4332] items-center justify-center hidden peer-checked:flex text-white text-[10px]">✓</div>
              </div>
              <span className="text-sm text-gray-400 font-bold">Keep me authenticated</span>
            </label>
          </div>

          <button type="submit" className="btn-premium">
            Enter Network Portal
          </button>
        </form>

        {/* Sign Up Link */}
        {currentRole === 'patient' && (
          <div className="mt-12 text-center">
            <p className="text-sm text-gray-400 font-bold tracking-tight">
              New to the grid?{' '}
              <Link to="/signup" className="text-[#1B4332] font-black hover:underline ml-1 underline-offset-4">
                Register as Patient
              </Link>
            </p>
          </div>
        )}

        {/* Trust Section */}
        <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col items-center gap-4">
          <p className="text-[9px] text-gray-400 uppercase tracking-[0.4em] font-black">Secure Healthcare Infrastructure</p>
          <div className="flex gap-8 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b1/HIPAA_Logo.svg" alt="HIPAA" className="h-6" />
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[8px] font-black text-gray-900 uppercase">ISO 27001</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
