import React, { useState, useEffect, useRef } from 'react';
import { apiFetch } from '../utils/auth';

export default function HospitalSearchAndGrid() {
  const [searchQuery, setSearchQuery] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const initialLoadDone = useRef(false);

  const fetchHospitals = async (query = '', spec = '') => {
    try {
      if (!initialLoadDone.current) setLoading(true);
      setError(null);
      // Use the real /api/hospitals/nearby/ endpoint (AllowAny — no auth needed)
      const params = new URLSearchParams({ lat: 22.7196, lng: 75.8577 });
      if (query) params.append('search', query);
      const res = await fetch(`http://127.0.0.1:8000/api/hospitals/nearby/?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        // data is a flat array — map it to what the UI expects
        const mapped = data.map(h => ({
          id: h.id,
          name: h.name,
          specialties: h.treatments || ['Emergency', 'General Ward', 'ICU Care'],
          beds: h.general ?? 0,
          generalTotal: h.generalTotal ?? 0,
          icu: h.icu ?? 0,
          icuTotal: h.icuTotal ?? 0,
          distance: h.dist != null ? `${h.dist} km` : 'N/A',
          location: h.location || '',
          status: (h.icu > 0) ? 'Operational' : 'High Load',
          image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=400&q=80',
          rating: (4.1 + Math.random() * 0.8).toFixed(1),
          phone: h.phone || ''
        }));
        // If query set, filter client-side by name
        const filtered = query
          ? mapped.filter(h => h.name.toLowerCase().includes(query.toLowerCase()))
          : mapped;
        setHospitals(filtered);
      } else {
        setHospitals([]);
      }
      initialLoadDone.current = true;
      setLoading(false);
    } catch (e) {
      console.error("Error fetching hospitals:", e);
      setError('Error loading hospitals. Please try again.');
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => fetchHospitals(), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleSearch = () => {
    fetchHospitals(searchQuery, specialty);
    if (searchQuery || specialty) {
      const hub = document.getElementById('live-network-hub');
      if (hub) hub.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Hospital Search */}
      <section id="hospital-search" className="reveal relative py-20 bg-white">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="bg-[#1B4332] rounded-[48px] p-10 md:p-16 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-white/10 transition-all duration-700"></div>
            <div className="relative z-10 grid lg:grid-cols-[1fr_auto] gap-12 items-end">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl font-black text-white hero-heading italic">Find Care Near You.</h2>
                <p className="text-green-100/70 text-lg max-w-xl">Search 200+ hospitals across the MedGrid network. Filter by specialty, distance, and real-time ICU availability.</p>
                <div className="flex flex-col md:flex-row gap-4 bg-white/10 p-2 rounded-[32px] border border-white/10 backdrop-blur-md">
                  <div className="flex-1 relative">
                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-green-200">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                      </svg>
                    </span>
                    <input type="text" id="hospitalSearchInput" placeholder="Hospital name or city..."
                      className="w-full bg-transparent pl-14 pr-6 py-4 rounded-full text-white placeholder:text-green-200/50 outline-none font-bold"
                      value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') handleSearch(); }} />
                  </div>
                  <select id="specialtyFilter" value={specialty} onChange={(e) => setSpecialty(e.target.value)}
                    className="bg-white/10 text-white px-8 py-4 rounded-full border-none outline-none font-bold appearance-none cursor-pointer hover:bg-white/20 transition-all">
                    <option value="" className="bg-[#1B4332]">All Specialties</option>
                    <option value="cardiology" className="bg-[#1B4332]">Cardiology</option>
                    <option value="trauma" className="bg-[#1B4332]">Trauma Center</option>
                    <option value="pediatrics" className="bg-[#1B4332]">Pediatrics</option>
                    <option value="neurology" className="bg-[#1B4332]">Neurology</option>
                  </select>
                  <button id="searchBtn" onClick={handleSearch}
                    className="bg-[#E9EDC9] text-[#1B4332] px-10 py-4 rounded-full font-black hover:scale-105 transition-all shadow-lg active:scale-95">SEARCH GRID</button>
                </div>
              </div>
              <div className="hidden lg:block pb-2">
                <div className="flex items-center gap-4 text-white">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-[0_0_15px_rgba(74,222,128,0.5)]"></div>
                  <span className="text-xs font-black uppercase tracking-[0.2em] opacity-80">Network Live Sync</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Network Hub */}
      <section id="live-network-hub" className="reveal py-20 bg-[#FDFCF7]/50">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="flex justify-between items-end mb-16">
            <div className="space-y-2">
              <h2 className="text-4xl font-black text-[#1B4332] hero-heading italic uppercase tracking-tight">Real-Time Grid.</h2>
              <p className="text-gray-400 font-medium">Synced hospitals in your current geographic cluster.</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="px-6 py-2 rounded-full border border-gray-100 bg-white text-[10px] font-black uppercase tracking-widest text-[#1B4332] hover:bg-gray-50 transition-all flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span> Sort: Nearest
              </button>
            </div>
          </div>

          <div id="hospitalGrid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading && (
              <div className="col-span-full py-20 text-center space-y-4">
                <div className="w-16 h-16 bg-[#1B4332]/5 rounded-full flex items-center justify-center mx-auto">
                  <div className="w-8 h-8 border-4 border-[#1B4332] border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="text-gray-400 font-black uppercase tracking-widest text-xs">Fetching Network Data...</p>
              </div>
            )}
            {error && <div className="col-span-full py-20 text-center text-red-500">{error}</div>}
            {!loading && !error && hospitals.length === 0 && (
              <div className="col-span-full py-20 text-center space-y-4">
                <p className="text-gray-400 font-black uppercase tracking-widest text-lg italic">No hospitals found matching your criteria.</p>
                <button onClick={() => window.location.reload()} className="text-[#1B4332] font-bold underline">Reset Search</button>
              </div>
            )}
            {!loading && !error && hospitals.map((h) => (
              <div key={h.id} className="bg-white rounded-[40px] border border-gray-100 overflow-hidden group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col h-full">
                <div className="relative h-56 overflow-hidden">
                  <img src={h.image} alt={h.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                    <div>
                      <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-black text-white uppercase tracking-widest border border-white/20 mb-2 inline-block">{h.status}</span>
                      <h3 className="text-xl font-black text-white hero-heading">{h.name}</h3>
                      {h.location && <p className="text-white/70 text-xs font-bold mt-1">{h.location}</p>}
                    </div>
                  </div>
                </div>
                <div className="px-8 py-6 border-b border-gray-50 grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">General</p>
                    <p className="text-lg font-black text-[#1B4332]">{h.beds}/{h.generalTotal}</p>
                  </div>
                  <div className="text-center border-x border-gray-100">
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">ICU</p>
                    <p className={`text-lg font-black ${h.icu > 0 ? 'text-green-600' : 'text-red-400'}`}>{h.icu}/{h.icuTotal}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Distance</p>
                    <p className="text-lg font-black text-blue-600">{h.distance}</p>
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {h.specialties.map((s, i) => (
                        <span key={i} className="bg-gray-50 px-3 py-1 rounded-full text-[9px] font-black text-[#1B4332] uppercase border border-gray-100">{s}</span>
                      ))}
                    </div>
                    <p className="text-sm text-gray-500 leading-relaxed">Top-rated emergency facility with 24/7 specialist availability and direct ambulance dispatch nodes.</p>
                  </div>
                  <div className="mt-8 pt-8 border-t border-gray-50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-amber-400">★</span>
                      <span className="font-black text-sm">{h.rating}</span>
                    </div>
                    <a href="/patient-portal" className="bg-[#1B4332] text-white px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg">View Profile</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
