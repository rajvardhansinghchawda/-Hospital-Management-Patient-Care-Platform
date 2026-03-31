import React, { useState, useRef } from 'react';
import { Auth } from '../utils/auth';
import { getIcon } from '../utils/icons';

const roleLabels = {
  'hospital-admin': 'Hospital Admin',
  'doctor': 'Doctor / Specialist',
  'dispatcher': 'Ambulance Dispatcher',
  'coordinator': 'City Coordinator',
  'patient': 'Patient / General User'
};
const dashboardRoles = ['hospital-admin', 'doctor', 'dispatcher', 'coordinator'];

export function SignInModal({ isOpen, onClose, onSwitchToSignUp, showToast }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password || !role) { showToast('Please fill in all fields', 'error'); return; }
    setLoading(true);
    const res = await Auth.signin(email, password, role);
    setLoading(false);
    if (!res.success) { showToast(res.error, 'error'); return; }
    onClose();
    const user = Auth.user;
    if (dashboardRoles.includes(role)) {
      showToast(`Welcome back, ${user.name}! Redirecting...`);
      setTimeout(() => { window.location.href = '/patient-portal'; }, 800);
    } else {
      showToast(`Welcome back, ${user.name}! Signed in as ${roleLabels[role]}`);
      window.location.reload();
    }
  };

  if (!isOpen) return null;
  return (
    <div id="signInModal" className="modal-overlay active" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-container">
        <div className="modal-header">
          <button className="modal-close" onClick={onClose}>&times;</button>
          <div className="modal-logo">+</div>
          <h2>Welcome Back</h2>
          <p>Sign in to your MedGrid account</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="signinEmail">Email Address</label>
            <input type="email" id="signinEmail" placeholder="you@hospital.org" required value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="form-group">
            <label htmlFor="signinPassword">Password</label>
            <div className="password-wrapper">
              <input type={showPw ? 'text' : 'password'} id="signinPassword" placeholder="Enter your password" required value={password} onChange={e => setPassword(e.target.value)} />
              <button type="button" className="password-toggle" onClick={() => setShowPw(!showPw)}>👁</button>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="signinRole">Sign in as</label>
            <select id="signinRole" required value={role} onChange={e => setRole(e.target.value)}>
              <option value="" disabled>Select your role</option>
              <option value="hospital-admin">🏥 Hospital Admin</option>
              <option value="doctor">🩺 Doctor / Specialist</option>
              <option value="dispatcher">🚑 Ambulance Dispatcher</option>
              <option value="coordinator">🏛️ City Coordinator</option>
              <option value="patient">👤 Patient / General User</option>
            </select>
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>{loading ? 'Signing in...' : 'Sign In →'}</button>
        </form>
        <div className="modal-footer">Don't have an account? <a onClick={onSwitchToSignUp} style={{ cursor: 'pointer' }}>Create one</a></div>
      </div>
    </div>
  );
}

export function SignUpModal({ isOpen, onClose, onSwitchToSignIn, showToast }) {
  const [selectedRole, setSelectedRole] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [roleData, setRoleData] = useState({});
  const formRef = useRef(null);

  const roles = [
    { id: 'hospital-admin', icon: '🏥', label: 'Hospital Admin' },
    { id: 'doctor', icon: '🩺', label: 'Doctor / Specialist' },
    { id: 'dispatcher', icon: '🚑', label: 'Ambulance Dispatcher' },
    { id: 'coordinator', icon: '🏛️', label: 'City Coordinator' },
    { id: 'patient', icon: '👤', label: 'Patient / General' },
  ];

  const handleRoleSelect = (r) => { setSelectedRole(r); setRoleData({}); };
  const updateRoleData = (key, val) => setRoleData(prev => ({ ...prev, [key]: val }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedRole) { showToast('Please select a role first', 'error'); return; }
    if (!name || !email || !password) { showToast('Please fill in all account details', 'error'); return; }
    const payload = { full_name: name, email, password, password2: password, role: selectedRole, ...roleData };
    setLoading(true);
    const res = await Auth.register(payload, true);
    setLoading(false);
    if (!res.success) { showToast(res.error, 'error'); return; }
    onClose();
    if (dashboardRoles.includes(selectedRole)) {
      showToast('Account created! Redirecting to dashboard...');
      setTimeout(() => { window.location.href = '/patient-portal'; }, 800);
    } else {
      showToast(`Account created! Welcome, ${name} (${roleLabels[selectedRole]})`);
      window.location.reload();
    }
  };

  const resetForm = () => { setSelectedRole(null); setName(''); setEmail(''); setPassword(''); setRoleData({}); };
  const handleClose = () => { resetForm(); onClose(); };

  if (!isOpen) return null;
  return (
    <div id="signUpModal" className="modal-overlay active" onClick={(e) => { if (e.target === e.currentTarget) handleClose(); }}>
      <div className="modal-container">
        <div className="modal-header">
          <button className="modal-close" onClick={handleClose}>&times;</button>
          <div className="modal-logo">+</div>
          <h2>Join MedGrid</h2>
          <p>Select your role to get started</p>
        </div>
        <form ref={formRef} onSubmit={handleSubmit}>
          <div className="role-grid" id="roleGrid">
            {roles.map(r => (
              <div key={r.id} className={`role-card ${selectedRole === r.id ? 'selected' : ''}`} data-role={r.id} onClick={() => handleRoleSelect(r.id)}>
                <span className="role-icon">{r.icon}</span>
                <span className="role-name">{r.label}</span>
              </div>
            ))}
          </div>
          {selectedRole && (
            <>
              <div id="commonFields">
                <div className="modal-divider">Account Details</div>
                <div className="form-group"><label htmlFor="signupFullName">Full Name</label><input type="text" id="signupFullName" placeholder="Your full name" required value={name} onChange={e => setName(e.target.value)} /></div>
                <div className="form-group"><label htmlFor="signupEmail">Email Address</label><input type="email" id="signupEmail" placeholder="you@hospital.org" required value={email} onChange={e => setEmail(e.target.value)} /></div>
                <div className="form-group"><label htmlFor="signupPassword">Password</label>
                  <div className="password-wrapper">
                    <input type={showPw ? 'text' : 'password'} id="signupPassword" placeholder="Min. 8 characters" required minLength="8" value={password} onChange={e => setPassword(e.target.value)} />
                    <button type="button" className="password-toggle" onClick={() => setShowPw(!showPw)}>👁</button>
                  </div>
                </div>
              </div>
              {/* Role-specific fields */}
              {selectedRole === 'hospital-admin' && (
                <div className="role-fields active"><div className="role-fields-header">Hospital Admin Details</div>
                  <div className="form-group"><label>Hospital Name</label><input type="text" placeholder="e.g., St. Jude Medical Center" onChange={e => updateRoleData('hospitalName', e.target.value)} /></div>
                  <div className="form-group"><label>Facility ID</label><input type="text" placeholder="e.g., FAC-20234" onChange={e => updateRoleData('facilityId', e.target.value)} /></div>
                  <div className="form-group"><label>Proof of Employment (Document ID)</label><input type="text" placeholder="Employee badge or document number" onChange={e => updateRoleData('proofOfEmployment', e.target.value)} /></div>
                  <div className="form-group"><label>Work Email</label><input type="email" placeholder="admin@hospital.org" onChange={e => updateRoleData('workEmail', e.target.value)} /></div>
                </div>
              )}
              {selectedRole === 'doctor' && (
                <div className="role-fields active"><div className="role-fields-header">Doctor / Specialist Details</div>
                  <div className="form-group"><label>Medical License Number (NPI/MCI)</label><input type="text" placeholder="e.g., 1234567890" onChange={e => updateRoleData('licenseNumber', e.target.value)} /></div>
                  <div className="form-group"><label>Specialization</label>
                    <select onChange={e => updateRoleData('specialization', e.target.value)} defaultValue="">
                      <option value="" disabled>Select specialization</option>
                      <option value="cardiology">Cardiology</option><option value="neurology">Neurology</option><option value="orthopedics">Orthopedics</option>
                      <option value="pulmonology">Pulmonology</option><option value="emergency">Emergency Medicine</option><option value="surgery">General Surgery</option>
                      <option value="pediatrics">Pediatrics</option><option value="other">Other</option>
                    </select>
                  </div>
                  <div className="form-group"><label>Affiliated Hospital</label><input type="text" placeholder="e.g., Metro General Hospital" onChange={e => updateRoleData('affiliatedHospital', e.target.value)} /></div>
                </div>
              )}
              {selectedRole === 'dispatcher' && (
                <div className="role-fields active"><div className="role-fields-header">Dispatcher Details</div>
                  <div className="form-group"><label>Fleet ID</label><input type="text" placeholder="e.g., FLT-0089" onChange={e => updateRoleData('fleetId', e.target.value)} /></div>
                  <div className="form-group"><label>Vehicle Registration</label><input type="text" placeholder="e.g., AMB-4521-TX" onChange={e => updateRoleData('vehicleReg', e.target.value)} /></div>
                  <div className="form-group"><label>Emergency Service Provider Name</label><input type="text" placeholder="e.g., CityMed Emergency Services" onChange={e => updateRoleData('serviceProvider', e.target.value)} /></div>
                </div>
              )}
              {selectedRole === 'coordinator' && (
                <div className="role-fields active"><div className="role-fields-header">City Coordinator Details</div>
                  <div className="form-group"><label>Government Department</label><input type="text" placeholder="e.g., Dept. of Public Health" onChange={e => updateRoleData('govDept', e.target.value)} /></div>
                  <div className="form-group"><label>Employee Badge ID</label><input type="text" placeholder="e.g., GOV-88421" onChange={e => updateRoleData('badgeId', e.target.value)} /></div>
                  <div className="form-group"><label>Jurisdiction (City/District)</label><input type="text" placeholder="e.g., Austin Metro District" onChange={e => updateRoleData('jurisdiction', e.target.value)} /></div>
                </div>
              )}
              {selectedRole === 'patient' && (
                <div className="role-fields active"><div className="role-fields-header">Patient Details</div>
                  <div className="form-group"><label>Date of Birth</label><input type="date" onChange={e => updateRoleData('dob', e.target.value)} /></div>
                  <div className="form-group"><label>Emergency Contact</label><input type="tel" placeholder="e.g., +1 555-012-3456" onChange={e => updateRoleData('emergencyContact', e.target.value)} /></div>
                  <div className="form-group"><label>Blood Group</label>
                    <select onChange={e => updateRoleData('bloodGroup', e.target.value)} defaultValue="">
                      <option value="" disabled>Select blood group</option>
                      <option value="A+">A+</option><option value="A-">A−</option><option value="B+">B+</option><option value="B-">B−</option>
                      <option value="AB+">AB+</option><option value="AB-">AB−</option><option value="O+">O+</option><option value="O-">O−</option>
                    </select>
                  </div>
                </div>
              )}
              <div id="signUpSubmitArea"><button type="submit" className="btn-primary" disabled={loading}>{loading ? 'Creating account...' : 'Create Account →'}</button></div>
            </>
          )}
        </form>
        <div className="modal-footer">Already have an account? <a onClick={() => { resetForm(); onSwitchToSignIn(); }} style={{ cursor: 'pointer' }}>Sign in</a></div>
      </div>
    </div>
  );
}
