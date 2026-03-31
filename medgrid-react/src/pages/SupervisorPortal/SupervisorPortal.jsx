import React, { useState, useEffect } from 'react';
import { Auth, apiFetch } from '../../utils/auth';
import { getIcon } from '../../utils/icons';
import MonitorSection from './components/MonitorSection';
import AlertsSection from './components/AlertsSection';
import CorrectionsSection from './components/CorrectionsSection';
import VerificationsSection from './components/VerificationsSection';
import SupervisorStaffSection from './components/SupervisorStaffSection';
import { initialMonitorData, generateFeedEvent } from './data';

export default function SupervisorPortal() {
  const [activeSection, setActiveSection] = useState('monitor');
  const user = Auth.user || { name: 'Supervisor User', role: 'supervisor', hospital: 1 };

  // Central state holding realistic tracking across components
  const [monitorData, setMonitorData] = useState(initialMonitorData);

  useEffect(() => {
    Auth.checkAccess('supervisor');
    window.scrollTo(0, 0);

    const hospitalId = user.hospital || 1; // Default to 1 for monitoring if not specified
    
    // 1. Initial Alerts Fetch (Mocked for now as we don't have a dedicated Global Alerts API yet, but ready for one)
    const fetchAlerts = async () => {
       try {
         // Placeholder for real alerts API if needed
         // const res = await apiFetch(`/api/alerts/hospital/${hospitalId}/`);
       } catch (e) {}
    };
    fetchAlerts();

    // 2. WebSocket Real-time Feed
    const token = localStorage.getItem('medgrid_access_token');
    const wsUrl = `ws://127.0.0.1:8000/ws/hospital/${hospitalId}/?token=${token}`;
    const ws = new WebSocket(wsUrl);

    ws.onmessage = (event) => {
      const payload = JSON.parse(event.data);
      const { type, data, msg, timestamp } = payload;
      
      setMonitorData(prev => {
        // Create a new event for the monitoring feed
        const newFeedEvent = {
          id: Date.now(),
          hospital: data.hospital_name || 'System',
          patient: data.patient?.name || 'N/A',
          action: msg || type.toUpperCase(),
          timestamp: timestamp || 'Just now',
          type: type === 'bed_update' ? 'capacity' : 'resource',
          analyzed: { risk: (type === 'alert' ? 'high' : 'low') }
        };

        let newAlerts = prev.alerts;
        if (type === 'alert') {
          const newAlert = {
            id: data.alert.id,
            severity: data.alert.severity,
            hospital: data.hospital_name || 'System',
            desc: msg,
            status: 'Open',
            timestamp: 'Just now'
          };
          newAlerts = [newAlert, ...prev.alerts].slice(0, 20);
        } else if (type === 'alert_update') {
          newAlerts = prev.alerts.map(a => a.id === data.alert.id ? { ...a, status: 'Acknowledged' } : a);
        }

        return {
          ...prev,
          events: [newFeedEvent, ...prev.events].slice(0, 15),
          alerts: newAlerts
        };
      });
    };

    return () => ws.close();
  }, [user.hospital]);

  const handleLogout = () => {
    Auth.logout();
    window.location.href = '/signin';
  };

  const menuItems = [
    { id: 'monitor', label: 'Real-time Hub', icon: 'stats' },
    { id: 'alerts', label: 'AI Alerts', icon: 'alert' },
    { id: 'corrections', label: 'Corrections', icon: 'edit' },
    { id: 'verifications', label: 'Verifications', icon: 'record' },
    { id: 'staff', label: 'Staff Desk', icon: 'user' }
  ];

  const getHeaderTitle = () => {
    switch (activeSection) {
      case 'monitor': return 'Network Monitoring';
      case 'alerts': return 'Anomaly Archives';
      case 'corrections': return 'Correction Console';
      case 'verifications': return 'Facility Audit';
      case 'staff': return 'Staff Management';
      default: return 'MedGrid Supervisor';
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#FDFCF7] font-sans">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-100 flex flex-col z-50 shrink-0">
        <div className="p-8 pb-12 flex items-center gap-3">
          <div className="w-10 h-10 bg-[#1B4332] rounded-xl flex items-center justify-center">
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
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold uppercase">
              {user.name ? user.name.charAt(0) : 'S'}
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
              {getHeaderTitle()}
            </h1>
            {activeSection === 'monitor' && (
              <div className="flex gap-2">
                  <span className="px-3 py-1 bg-purple-50 text-purple-600 text-[10px] font-black uppercase tracking-widest rounded-full border border-purple-100">Live Feed</span>
                  <span className="px-3 py-1 bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest rounded-full border border-blue-100">System Verified</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">AI Anomaly Detection Active</span>
          </div>
        </header>

        <div className="flex-1 overflow-hidden" id="main-content">
          {activeSection === 'monitor' && <MonitorSection data={monitorData} />}
          {activeSection === 'alerts' && <AlertsSection alerts={monitorData.alerts} />}
          {activeSection === 'corrections' && <CorrectionsSection monitorData={monitorData} setMonitorData={setMonitorData} user={user} />}
          {activeSection === 'verifications' && <VerificationsSection verifications={monitorData.verifications} />}
          {activeSection === 'staff' && <SupervisorStaffSection />}
        </div>
      </main>
    </div>
  );
}
