import React, { useState } from 'react';

export default function SearchSection({ hospitals, onOpenProfile }) {
  const [viewMode, setViewMode] = useState('list');
  const [radius, setRadius] = useState(2000);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [filterIcu, setFilterIcu] = useState(false);
  const [filterGeneral, setFilterGeneral] = useState(false);
  const [filterVentilator, setFilterVentilator] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all');

  const filteredHospitals = hospitals.filter(h => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = h.name.toLowerCase().includes(q) || h.treatments.some(t => t.toLowerCase().includes(q));
    const matchesDist = radius >= 2000 ? true : h.dist <= radius;
    const matchesIcu = !filterIcu || h.icu > 0;
    const matchesGeneral = !filterGeneral || h.general > 0;
    const matchesVent = !filterVentilator || h.ventilator;
    const matchesCat = filterCategory === 'all' || h.category === filterCategory;

    return matchesSearch && matchesDist && matchesIcu && matchesGeneral && matchesVent && matchesCat;
  });

  const resetFilters = () => {
    setSearchQuery('');
    setRadius(2000);
    setFilterIcu(false);
    setFilterGeneral(false);
    setFilterVentilator(false);
    setFilterCategory('all');
  };

  return (
    <section className="portal-section active space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h2 className="text-4xl font-black text-[#1B4332] hero-heading italic leading-tight">Search & Discovery</h2>
          <p className="text-gray-500 font-medium">Browse verified hospitals with live resource status.</p>
        </div>
        <div className="flex bg-gray-100 p-1.5 rounded-2xl border border-gray-200 shadow-inner">
          <button onClick={() => setViewMode('list')} className={`px-8 py-3 rounded-xl text-[10px] font-black transition-all ${viewMode === 'list' ? 'bg-white shadow-xl text-[#1B4332]' : 'text-gray-400 hover:text-gray-600'}`}>LIST VIEW</button>
          <button onClick={() => setViewMode('map')} className={`px-8 py-3 rounded-xl text-[10px] font-black transition-all ${viewMode === 'map' ? 'bg-white shadow-xl text-[#1B4332]' : 'text-gray-400 hover:text-gray-600'}`}>MAP VIEW</button>
        </div>
      </div>

      <div className="discovery-container grid lg:grid-cols-[300px_1fr] gap-12">
        {/* Filters */}
        <aside className="space-y-8 bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm h-fit sticky top-32">
          <div className="flex items-center justify-between">
            <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Filter Panel</h4>
            <button onClick={resetFilters} className="text-[10px] font-black text-green-600 hover:underline">RESET ALL</button>
          </div>

          <div className="space-y-10">
            <div className="space-y-4">
              <div className="flex justify-between text-xs font-black text-gray-900">
                <span className="uppercase tracking-widest">Radius</span>
                <span className="text-green-600">{radius >= 2000 ? 'Anywhere' : `${radius} km`}</span>
              </div>
              <input type="range" min="1" max="2000" step="5" value={radius} onChange={(e) => setRadius(parseInt(e.target.value))} className="w-full accent-[#1B4332] h-1.5 bg-gray-100 rounded-full appearance-none cursor-pointer" />
            </div>

            <div className="space-y-4 pt-6 border-t border-gray-50">
                <label className="flex items-center justify-between cursor-pointer group">
                  <span className="text-sm font-bold text-gray-600 group-hover:text-[#1B4332] transition-colors">ICU Available</span>
                  <div className="relative inline-flex items-center">
                    <input type="checkbox" checked={filterIcu} onChange={(e) => setFilterIcu(e.target.checked)} className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer group">
                  <span className="text-sm font-bold text-gray-600 group-hover:text-[#1B4332] transition-colors">General Beds</span>
                  <div className="relative inline-flex items-center">
                    <input type="checkbox" checked={filterGeneral} onChange={(e) => setFilterGeneral(e.target.checked)} className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                  </div>
                </label>
                <label className="flex items-center justify-between cursor-pointer group">
                  <span className="text-sm font-bold text-gray-600 group-hover:text-[#1B4332] transition-colors">Ventilators</span>
                  <div className="relative inline-flex items-center">
                    <input type="checkbox" checked={filterVentilator} onChange={(e) => setFilterVentilator(e.target.checked)} className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                  </div>
                </label>
            </div>

            <div className="space-y-4 pt-6 border-t border-gray-50">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Hospital Category</label>
              <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl text-xs font-bold text-gray-700 outline-none focus:border-green-600 transition-all">
                <option value="all">Every Provider</option>
                <option value="government">Government / Public</option>
                <option value="private">Private / Multispecialty</option>
                <option value="trauma">Trauma Center</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Results */}
        <div className="space-y-8">
          <div className="relative group">
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none group-focus-within:text-green-600 text-gray-400 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
            </div>
            <input type="text" placeholder="Search by name, treatment, or location..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-16 pr-8 py-6 bg-white border border-gray-100 rounded-full shadow-sm text-xl font-bold text-[#1B4332] focus:shadow-2xl focus:border-green-100 transition-all outline-none" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredHospitals.length === 0 ? (
                <div className="col-span-full py-24 text-center">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-300"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><line x1="12" y1="22" x2="12" y2="12"></line><path d="M9 12h6"></path><path d="M12 9v6"></path></svg>
                    </div>
                    <p className="text-xl font-black text-gray-300 uppercase tracking-widest italic">No Data Nodes Found</p>
                    <button onClick={resetFilters} className="text-xs font-black text-green-600 mt-4 underline decoration-green-200 underline-offset-4">RESET PARAMETERS</button>
                </div>
            ) : (
              filteredHospitals.map(h => (
                <div key={h.id} onClick={() => onOpenProfile(h.id)} className="bg-white rounded-[40px] border border-gray-100 p-8 space-y-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 cursor-pointer group">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden bg-gray-100 border border-gray-200">
                        <img src={h.image} className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700" alt={h.name} />
                      </div>
                      <div>
                        <h3 className="text-xl font-black text-[#1B4332] group-hover:text-green-600 transition-colors">{h.name}</h3>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{h.category} • {h.location}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                      <div className="space-y-3">
                          <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                              <span className={h.icu > 5 ? 'text-red-600' : 'text-orange-500'}>ICU Nodes Active</span>
                              <span className="text-gray-900">{h.icu} / {h.icuTotal}</span>
                          </div>
                          <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                              <div className="h-full bg-red-500 transition-all duration-1000" style={{ width: `${(h.icu / h.icuTotal) * 100}%` }}></div>
                          </div>
                      </div>
                      <div className="space-y-3">
                          <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                              <span className="text-blue-600">General Capacity</span>
                              <span className="text-gray-900">{h.general} / {h.generalTotal}</span>
                          </div>
                          <div className="h-2 w-full bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                              <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${(h.general / h.generalTotal) * 100}%` }}></div>
                          </div>
                      </div>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                      <div className="flex gap-2">
                          {h.treatments.slice(0, 2).map((t, i) => (
                            <span key={i} className="px-3 py-1 bg-gray-50 rounded-full text-[9px] font-bold text-gray-500 border border-gray-100">{t}</span>
                          ))}
                      </div>
                      <div className="flex items-center gap-1 text-green-600 font-black text-xs">
                          EXPLORE 
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                      </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
