import React, { useState, useEffect } from 'react';
import PortalNavbar from './components/PortalNavbar';
import EmergencySOS from './components/EmergencySOS';
import HomeSection from './components/HomeSection';
import SearchSection from './components/SearchSection';
import MyBookingsSection from './components/MyBookingsSection';
import ProfileSection from './components/ProfileSection';
import BookingWizard from './components/BookingWizard';
import HospitalProfile from './components/HospitalProfile';
import { Auth, apiFetch } from '../../utils/auth';
import './patient-portal.css';

export default function PatientPortal() {
  const [activeSection, setActiveSection] = useState('home');
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState([]);
  
  // Modal states
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [wizardTargetId, setWizardTargetId] = useState(null);
  
  const [detailedHospitalId, setDetailedHospitalId] = useState(null);
  const [toasts, setToasts] = useState([]);
  
  const user = Auth.user || { name: 'Patient' };

  const fetchHospitals = async (search = '') => {
    setLoading(true);
    try {
      // For now, using default lat/lng (could improve with geolocation)
      const res = await apiFetch(`/api/hospitals/nearby/?search=${search}&lat=28.6139&lng=77.2090`);
      if (res.ok) {
        const data = await res.json();
        setHospitals(data);
      }
    } catch (e) {
      console.error("Search failed:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Check access on mount
    Auth.checkAccess('patient');
    window.scrollTo(0, 0);
    fetchHospitals();
  }, []);

  const handleNavigate = (section) => {
    if (section === 'home' || section === 'search') {
       fetchHospitals();
    }
    if (section === 'profile-details') {
       setActiveSection(section);
       window.scrollTo({ top: 0, behavior: 'smooth' });
       return;
    }
    setDetailedHospitalId(null);
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (title, msg) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, title, msg }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter(t => t.id !== id));
    }, 4000);
  };

  const handleSOS = () => {
    if (!window.confirm("⚠️ Tapping SOS will instantly dispatch the nearest ICU ambulance to your location. Proceed?")) return;
    
    showToast('SOS ACTIVATED', 'Emergency dispatch in progress...');
    
    const newBooking = {
      id: 'SOS-' + Math.floor(Math.random() * 9000),
      hospital: mockHospitals[0].name,
      type: 'Emergency SOS (ICU)',
      status: 'Dispatched',
      date: new Date().toLocaleDateString()
    };
    
    setBookings([newBooking, ...bookings]);
    
    setWizardTargetId(mockHospitals[0].id);
    setIsWizardOpen(true);
  };

  const handleBookResource = (hospitalId, type) => {
    const h = mockHospitals.find(x => x.id === hospitalId);
    const booking = {
        id: 'BK' + Math.floor(Math.random() * 9000 + 1000),
        hospital: h.name,
        type: `${type} Bed`,
        status: 'Reserved',
        date: new Date().toLocaleDateString()
    };
    setBookings([booking, ...bookings]);
    showToast('✓ Booking Confirmed', `Reserved ${type} at ${h.name}`);
    handleNavigate('bookings');
  };

  const finalizeAmbulanceBooking = (hospitalId, ambulanceType) => {
    const h = mockHospitals.find(x => x.id === hospitalId) || mockHospitals[0];
    const newBooking = {
      id: 'AMB' + Math.floor(Math.random() * 9000),
      hospital: h.name,
      type: `Ambulance (${ambulanceType.toUpperCase()})`,
      status: 'On the way',
      date: new Date().toLocaleDateString()
    };
    setBookings([newBooking, ...bookings]);
    showToast('✓ Unit Dispatched', `Ambulance for ${user.name} is moving.`);
  };

  const handleOpenProfile = (id) => {
    setDetailedHospitalId(id);
    handleNavigate('profile-details');
  };

  return (
    <div className="font-sans min-h-screen bg-[#FDFCF7]">
      <PortalNavbar activeSection={activeSection} onNavigate={handleNavigate} />
      <EmergencySOS onSOS={handleSOS} />

      <main className="max-w-[1440px] mx-auto px-6 py-24 min-h-screen">
        {activeSection === 'home' && (
          <HomeSection 
            hospitals={hospitals} 
            onNavigate={handleNavigate} 
            onOpenProfile={handleOpenProfile}
            onOpenWizard={() => { setWizardTargetId(null); setIsWizardOpen(true); }}
          />
        )}
        
        {activeSection === 'search' && (
          <SearchSection 
            hospitals={hospitals} 
            onOpenProfile={handleOpenProfile} 
          />
        )}
        
        {activeSection === 'profile-details' && detailedHospitalId && (
          <HospitalProfile 
            hospital={hospitals.find(h => h.id === detailedHospitalId)} 
            onBack={() => handleNavigate('search')}
            onBookResource={handleBookResource}
            onOpenWizard={(id) => { setWizardTargetId(id); setIsWizardOpen(true); }}
          />
        )}
        
        {activeSection === 'bookings' && <MyBookingsSection bookings={bookings} />}
        {activeSection === 'profile' && <ProfileSection />}
      </main>

      {/* Modals & Toasts */}
      {isWizardOpen && (
        <BookingWizard 
          hospitalId={wizardTargetId} 
          hospitals={hospitals} 
          onClose={() => setIsWizardOpen(false)} 
          onFinalize={finalizeAmbulanceBooking} 
        />
      )}

      {toasts.length > 0 && (
        <div id="toastContainer" className="fixed bottom-8 left-8 z-[200] flex flex-col gap-4">
          {toasts.map(toast => (
            <div key={toast.id} className="bg-white p-6 rounded-[32px] shadow-2xl border-l-[6px] border-[#1B4332] animate-fadeIn pointer-events-auto min-w-[300px] flex items-center gap-4 transition-all">
              <div className="w-10 h-10 bg-green-50 rounded-2xl flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-green-600"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </div>
              <div>
                <p className="font-black text-sm text-[#1B4332]">{toast.title}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{toast.msg}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
