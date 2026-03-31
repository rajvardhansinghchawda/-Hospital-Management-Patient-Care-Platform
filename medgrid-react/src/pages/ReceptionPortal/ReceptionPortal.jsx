import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Auth } from '../../utils/auth';
import { getIcon } from '../../utils/icons';
import DashboardSection from './components/DashboardSection';
import RegistrationSection from './components/RegistrationSection';
import BedsSection from './components/BedsSection';
import TransfersSection from './components/TransfersSection';
import PatientsSection from './components/PatientsSection';
import { initialReceptionState } from './data';
import { apiFetch } from '../../utils/auth';

export default function ReceptionPortal() {
  const [activeSection, setActiveSection] = useState('overview');
  const user = Auth.user || { name: 'Reception Staff', role: 'reception', hospital: 1, hospitalName: 'City Central Hospital' };

  // Central Hub State
  const [portalState, setPortalState] = useState(initialReceptionState);
  const [loading, setLoading] = useState(true);

  // ── Transfer alert system ────────────────────────────────────────────────
  const [transferAlerts, setTransferAlerts] = useState([]); // pending incoming transfers
  const [alertBanner, setAlertBanner] = useState(null);     // current banner to show
  const seenTransferIds = useRef(new Set());

  const pollIncomingTransfers = useCallback(async () => {
    try {
      const res = await apiFetch('/api/transfers/incoming/');
      if (!res.ok) return;
      const data = await res.json();
      if (!Array.isArray(data)) return;

      setTransferAlerts(data);

      // Detect NEW transfers not seen before
      data.forEach(t => {
        if (!seenTransferIds.current.has(t.id)) {
          seenTransferIds.current.add(t.id);
          // Only fire banner for truly new ones (not on first load)
          if (seenTransferIds.current.size > data.length - 1 || Array.from(seenTransferIds.current).length > 1) {
            // Show banner alert
            setAlertBanner(t);
            // Auto-dismiss after 8s
            setTimeout(() => setAlertBanner(prev => prev?.id === t.id ? null : prev), 8000);
          }
        }
      });

      // Mark IDs from first load as seen so we don't alert for stale ones
      if (seenTransferIds.current.size === 0 && data.length > 0) {
        data.forEach(t => seenTransferIds.current.add(t.id));
      }
    } catch (e) {
      // silently ignore
    }
  }, []);

  useEffect(() => {
    Auth.checkAccess('reception');
    window.scrollTo(0, 0);

    const hospitalId = user.hospital;
    if (!hospitalId) return;

    let ws;
    const initPortal = async () => {
      // 1. Initial Data Fetch (Awaited to ensure any expired token is properly refreshed!)
      try {
        const res = await apiFetch(`/api/hospital/${hospitalId}/state/`);
        if (res.ok) {
          const data = await res.json();
          setPortalState(data);
        }
      } catch (err) {
        console.error("Failed to load hospital state:", err);
      } finally {
        setLoading(false);
      }

      // 2. WebSocket Setup
      // Grab freshly refreshed token directly after API response
      const token = localStorage.getItem('medgrid_access_token');
      const wsUrl = `ws://127.0.0.1:8000/ws/hospital/${hospitalId}/?token=${token}`;
      ws = new WebSocket(wsUrl);

      ws.onmessage = (event) => {
        const payload = JSON.parse(event.data);
        console.log("Real-time event received:", payload);
        
        const { type, data } = payload;
        
        setPortalState(prev => {
          let newState = { ...prev };

          if (type === 'admission') {
            newState.patients = [data.patient, ...prev.patients];
            const ward = data.patient.ward?.toLowerCase();
            if (ward && newState.beds[ward]) {
               newState.beds[ward] = newState.beds[ward].map(b => 
                  b.id === data.patient.bed ? { ...b, is_occupied: true, occupied_by: data.patient.id } : b
               );
            }
          } 
          else if (type === 'discharge') {
            newState.patients = prev.patients.map(p => 
              p.id === data.patient.id ? { ...p, status: 'discharged', bed: null } : p
            );
            const ward = data.patient.ward?.toLowerCase();
            if (ward && newState.beds[ward]) {
               newState.beds[ward] = newState.beds[ward].map(b => 
                  b.occupied_by === data.patient.id ? { ...b, is_occupied: false, occupied_by: null } : b
               );
            }
          }
          else if (type === 'bed_update') {
             const ward = data.bed.ward_type;
             if (newState.beds[ward]) {
                newState.beds[ward] = newState.beds[ward].map(b => 
                  b.id === data.bed.id ? data.bed : b
                );
             }
          }

          if (payload.msg) {
            const newActivity = {
              id: Date.now(),
              action: type.toUpperCase(),
              patient_name: data.patient?.name || "System",
              description: payload.msg,
              timestamp: payload.timestamp
            };
            newState.activity = [newActivity, ...prev.activity].slice(0, 20);
          }

          return newState;
        });
      };
    };

    initPortal();

    // Poll for incoming transfer requests every 20 seconds
    // (first call registers all current IDs as 'seen', subsequent ones detect new arrivals)
    const transferPollInterval = setInterval(pollIncomingTransfers, 20000);
    pollIncomingTransfers(); // immediate first call

    return () => {
      if (ws) ws.close();
      clearInterval(transferPollInterval);
    };
  }, [user.hospital, pollIncomingTransfers]);

  const handleLogout = () => {
    Auth.logout();
    window.location.href = '/signin';
  };

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: 'stats' },
    { id: 'patients', label: 'Patients', icon: 'patients' },
    { id: 'beds', label: 'Bed Management', icon: 'ward' },
    { id: 'transfers', label: 'Transfers', icon: 'announcement', badge: transferAlerts.length }
  ];

  const getHeaderTitle = () => {
    switch (activeSection) {
      case 'overview': return 'Morning Summary';
      case 'patients': return 'Active Patient Manifest';
      case 'beds': return 'Bed Control Map';
      case 'transfers': return 'Transfer Coordination';
      case 'registration': return 'Admission Desk';
      default: return 'Reception Ops';
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#FDFCF7] font-sans">
      {/* Sidebar Navigation */}
      <aside className="w-72 bg-white border-r border-gray-100 flex flex-col z-50 shrink-0">
        <div className="p-8 pb-12 flex items-center gap-3">
          <div className="w-10 h-10 bg-[#1B4332] rounded-xl flex items-center justify-center shadow-lg shadow-green-900/20">
            <span className="text-white font-bold text-xl">+</span>
          </div>
          <span className="text-2xl font-black text-[#1B4332] tracking-tight">MedGrid</span>
        </div>

        <nav className="flex-1 space-y-1">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-4 px-8 py-4 text-sm font-bold transition-all group ${
                activeSection === item.id 
                  ? 'bg-gray-50 text-[#1B4332] border-r-4 border-[#1B4332]' 
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <span 
                className={`group-hover:scale-110 transition-transform ${activeSection === item.id ? 'text-[#1B4332]' : ''}`} 
                dangerouslySetInnerHTML={{ __html: getIcon(item.icon, 18) }} 
              />
              {item.label}
              {item.badge > 0 && (
                <span className="ml-auto w-5 h-5 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center animate-pulse">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-8 border-t border-gray-50">
          <div className="flex items-center gap-3 mb-6 p-3 bg-gray-50 rounded-2xl">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold uppercase">
              {user.name ? user.name.charAt(0) : 'R'}
            </div>
            <div className="flex-1 min-w-0 text-left">
              <p className="text-xs font-black text-gray-900 truncate">{user.name}</p>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Hospital Ops</p>
            </div>
          </div>
          <button 
            onClick={handleLogout} 
            className="w-full flex items-center justify-center gap-2 py-3 text-red-500 font-bold text-xs uppercase tracking-widest hover:bg-red-50 rounded-xl transition-all"
          >
            <span dangerouslySetInnerHTML={{ __html: getIcon('logout', 14) }} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden bg-[#FDFCF7]">
        {/* Top Bar */}
        <header className="h-20 bg-[#FDFCF7]/85 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-10 shrink-0">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-black text-[#1B4332] hero-heading italic">Reception Ops</h1>
            {loading ? (
               <span className="px-3 py-1 bg-yellow-50 text-yellow-600 text-[10px] font-black uppercase tracking-widest rounded-full border border-yellow-100 animate-pulse">Syncing...</span>
            ) : (
               <span className="px-3 py-1 bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest rounded-full border border-green-100">Live Status</span>
            )}
          </div>
          <div className="flex items-center gap-6">
            <button className="relative w-10 h-10 flex items-center justify-center hover:bg-gray-50 rounded-xl transition-all text-[#F59E0B]">
              <span dangerouslySetInnerHTML={{ __html: getIcon('alert', 20) }} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-gray-100"></div>
            <div className="text-right">
              <p className="text-sm font-black text-gray-900">{portalState.hospital.name}</p>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Hospital ID: {portalState.hospital.id}</p>
            </div>
          </div>
        </header>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto p-10 bg-[#FDFCF7]">
          {activeSection === 'overview' && (
            <div className="animate-fadeIn">
              <DashboardSection 
                state={portalState} 
                onNavigate={setActiveSection} 
              />
            </div>
          )}

          {activeSection === 'registration' && (
            <div className="animate-fadeIn">
              <RegistrationSection 
                setPortalState={setPortalState} 
                onNavigate={setActiveSection} 
              />
            </div>
          )}

          {activeSection === 'beds' && (
            <div className="animate-fadeIn">
              <BedsSection 
                state={portalState} 
                setPortalState={setPortalState} 
              />
            </div>
          )}

          {activeSection === 'transfers' && (
            <div className="animate-fadeIn">
              <TransfersSection 
                state={portalState} 
                setPortalState={setPortalState} 
              />
            </div>
          )}

          {activeSection === 'patients' && (
            <div className="animate-fadeIn">
              <PatientsSection 
                state={portalState} 
                setPortalState={setPortalState} 
                onNavigate={setActiveSection} 
              />
            </div>
          )}
        </div>
      </main>

      {/* ── Floating Transfer Alert Banner ── */}
      {alertBanner && (
        <div className="fixed bottom-6 right-6 z-[9999] max-w-sm w-full animate-slideInUp">
          <div className="bg-white rounded-3xl border-2 border-orange-300 shadow-2xl overflow-hidden">
            {/* Orange top bar */}
            <div className="bg-orange-500 px-6 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-white">
                <span className="text-lg">🚨</span>
                <span className="font-black text-sm uppercase tracking-widest">Incoming Transfer Request</span>
              </div>
              <button
                onClick={() => setAlertBanner(null)}
                className="text-white/80 hover:text-white font-black text-lg leading-none"
              >
                ✕
              </button>
            </div>
            {/* Content */}
            <div className="p-5 space-y-3">
              <div>
                <p className="font-black text-[#1B4332] text-base">{alertBanner.patientName}</p>
                <p className="text-sm text-gray-500 font-medium">
                  Age {alertBanner.patientAge} · <span className="capitalize">{alertBanner.patientCondition}</span>
                </p>
              </div>
              <div className="bg-orange-50 rounded-2xl p-3 space-y-1">
                <p className="text-xs font-black text-gray-500 uppercase tracking-widest">From Hospital</p>
                <p className="font-black text-[#1B4332]">{alertBanner.fromHospital}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-[10px] font-black uppercase rounded-full">
                  {alertBanner.wardType} bed requested
                </span>
              </div>
              {alertBanner.reason && (
                <p className="text-xs text-gray-400 italic">"{alertBanner.reason}"</p>
              )}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => { setActiveSection('transfers'); setAlertBanner(null); }}
                  className="flex-1 bg-[#1B4332] text-white py-3 rounded-2xl font-black text-xs hover:bg-green-800 transition-all"
                >
                  VIEW IN TRANSFERS →
                </button>
                <button
                  onClick={() => setAlertBanner(null)}
                  className="px-5 bg-gray-100 text-gray-600 rounded-2xl font-black text-xs hover:bg-gray-200 transition-all"
                >
                  DISMISS
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
