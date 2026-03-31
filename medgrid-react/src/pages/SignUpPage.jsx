import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Auth } from '../utils/auth';
import { getIcon } from '../utils/icons';
import './auth.css';

export default function SignUpPage() {
  const [selectedRole, setSelectedRole] = useState('patient');
  const [name, setName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [hospitalName, setHospitalName] = useState('');
  const [ambulanceId, setAmbulanceId] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const typingRef = useRef(null);

  // Typing effect
  useEffect(() => {
    const heading = typingRef.current;
    if (!heading) return;

    const lines = [
      { text: 'Join the ', highlight: false },
      { text: 'future', highlight: true },
      { text: ' \nof medical \ncoordination.', highlight: false },
    ];

    let lineIdx = 0;
    let charIdx = 0;
    heading.innerHTML = '<span id="typing-content"></span><span class="typing-cursor"></span>';
    const contentSpan = heading.querySelector('#typing-content');
    let timeout;

    function type() {
      if (lineIdx < lines.length) {
        const currentLine = lines[lineIdx];
        if (charIdx < currentLine.text.length) {
          const char = currentLine.text[charIdx];
          const htmlChar = char === '\n' ? '<br>' : char;

          if (currentLine.highlight) {
            if (charIdx === 0) {
              const highlightSpan = document.createElement('span');
              highlightSpan.className = 'highlight';
              highlightSpan.id = `highlight-${lineIdx}`;
              contentSpan.appendChild(highlightSpan);
            }
            const hl = document.getElementById(`highlight-${lineIdx}`);
            if (hl) hl.innerHTML += htmlChar;
          } else {
            contentSpan.innerHTML += htmlChar;
          }

          charIdx++;
          timeout = setTimeout(type, Math.random() * 50 + 50);
        } else {
          lineIdx++;
          charIdx = 0;
          timeout = setTimeout(type, 200);
        }
      }
    }

    type();
    return () => clearTimeout(timeout);
  }, []);

  const roles = [
    { id: 'patient', icon: '👤', label: 'Patient' },
    { id: 'reception', icon: '🏥', label: 'Reception' },
    { id: 'supervisor', icon: '📍', label: 'Supervisor' },
    { id: 'admin', icon: '📊', label: 'Admin' },
    { id: 'ambulance', icon: '🚑', label: 'Fleet' },
  ];

  const showHospitalFields = ['reception', 'supervisor', 'admin'].includes(selectedRole);
  const showAmbulanceFields = selectedRole === 'ambulance';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors

    if (password !== confirmPassword) {
      setError('Keys do not match!');
      return;
    }
    if (!selectedRole) {
      setError('Please select your operational role.');
      return;
    }

    const data = {
      full_name: name || `${firstName} ${lastName}`.trim(), // Use optional name or combine first/last
      first_name: firstName,
      last_name: lastName,
      email,
      password,
      role: selectedRole,
    };
    if (showHospitalFields && hospitalName) data.hospitalName = hospitalName;
    if (showAmbulanceFields && ambulanceId) data.ambulanceId = ambulanceId;

    const result = await Auth.signup(data);
    if (result && result.success) {
      const user = Auth.user;
      if (user && user.role) {
        window.location.href = Auth.ROUTES[user.role] || '/';
      } else {
        navigate('/');
      }
    } else {
      setError(result?.error || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="signup-page-body">
      <div className="pulse-bg">
        <div className="pulse-circle"></div>
        <div className="pulse-circle"></div>
      </div>

      <main className="signup-card">
        {/* Sidebar Brand Column */}
        <div className="signup-side">
          <div className="space-y-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <span className="text-[#1B4332] text-xl font-bold">+</span>
              </div>
              <span className="text-2xl font-black tracking-tight">MedGrid</span>
            </div>

            <div className="space-y-6">
              <h2
                ref={typingRef}
                className="text-4xl font-bold leading-tight hero-heading italic"
              ></h2>
              <p className="text-green-100/60 leading-relaxed font-medium">
                Register your facility or profile to start syncing life-critical resources across the city dynamic.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10">
            <p className="text-[9px] font-black uppercase tracking-[0.3em] text-green-200/40 mb-3">Enterprise Grade Security</p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-green-200 font-bold">HIPAA Compliant</span>
              <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
            </div>
          </div>
        </div>

        {/* Main Form Column */}
        <div className="signup-form-area">
          <div className="max-w-xl mx-auto">
            <div className="mb-10">
              <h1 className="text-3xl font-black text-gray-900 hero-heading italic mb-2">Create Account</h1>
              <p className="text-gray-400 text-sm font-medium">
                Already registered?{' '}
                <Link to="/signin" className="text-[#1B4332] font-black hover:underline">Sign In</Link>
              </p>
              {error && <div className="p-3 mt-4 text-xs font-bold text-red-600 bg-red-50 border border-red-100 rounded-lg">{error}</div>}
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Role Picker */}
              <div>
                <label className="input-label">Select Your Role</label>
                <div className="role-selector">
                  {roles.map((r) => (
                    <div
                      key={r.id}
                      className={`role-option ${selectedRole === r.id ? 'selected' : ''}`}
                      onClick={() => setSelectedRole(r.id)}
                    >
                      <span className="block mb-1 flex justify-center text-[#1B4332] text-xl">{r.icon}</span>
                      <span className="text-[10px] font-black uppercase text-gray-400">{r.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Personal Section */}
              <div className="grid md:grid-cols-2 gap-x-8">
                <div className="input-wrapper">
                  <label className="input-label">First Name</label>
                  <div className="relative">
                    <input type="text" required placeholder="John" className="input-field"
                      value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                    <span className="field-icon">👤</span>
                  </div>
                </div>
                <div className="input-wrapper">
                  <label className="input-label">Last Name</label>
                  <div className="relative">
                    <input type="text" required placeholder="Doe" className="input-field"
                      value={lastName} onChange={(e) => setLastName(e.target.value)} />
                    <span className="field-icon">👤</span>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-x-8">
                <div className="input-wrapper">
                  <label className="input-label">Display Name (Optional)</label>
                  <div className="relative">
                    <input type="text" placeholder="Dr. John Doe" className="input-field"
                      value={name} onChange={(e) => setName(e.target.value)} />
                    <span className="field-icon">🆔</span>
                  </div>
                </div>
                <div className="input-wrapper">
                  <label className="input-label">Work Email</label>
                  <div className="relative">
                    <input type="email" required placeholder="john@hospital.com" className="input-field"
                      value={email} onChange={(e) => setEmail(e.target.value)} />
                    <span className="field-icon">📧</span>
                  </div>
                </div>
              </div>

              {/* Dynamic Sections */}
              {selectedRole && (showHospitalFields || showAmbulanceFields) && (
                <div className="space-y-8 pt-4 border-t border-gray-100">
                  {showHospitalFields && (
                    <div className="input-wrapper">
                      <label className="input-label">Facility Name</label>
                      <div className="relative">
                        <input type="text" placeholder="City Central Hospital" className="input-field"
                          value={hospitalName} onChange={(e) => setHospitalName(e.target.value)} />
                        <span className="field-icon">🏥</span>
                      </div>
                    </div>
                  )}
                  {showAmbulanceFields && (
                    <div className="input-wrapper">
                      <label className="input-label">Vehicle Identifier</label>
                      <div className="relative">
                        <input type="text" placeholder="AMB-04-NORTH" className="input-field"
                          value={ambulanceId} onChange={(e) => setAmbulanceId(e.target.value)} />
                        <span className="field-icon">🚑</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Password Section */}
              <div className="grid md:grid-cols-2 gap-x-8">
                <div className="input-wrapper">
                  <label className="input-label">Secure Key</label>
                  <div className="relative">
                    <input type="password" required placeholder="••••••••" className="input-field"
                      value={password} onChange={(e) => setPassword(e.target.value)} />
                    <span className="field-icon">🔒</span>
                  </div>
                </div>
                <div className="input-wrapper">
                  <label className="input-label">Confirm Key</label>
                  <div className="relative">
                    <input type="password" required placeholder="••••••••" className="input-field"
                      value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
                    <span className="field-icon">🛡️</span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button type="submit" className="btn-premium">
                  Initialize Grid Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
