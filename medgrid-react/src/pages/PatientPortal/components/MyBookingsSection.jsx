import React from 'react';

export default function MyBookingsSection({ bookings }) {
  return (
    <section className="portal-section active space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black text-[#1B4332]">My Experience History</h2>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white rounded-full text-xs font-bold text-[#1B4332] shadow-sm">Upcoming</button>
          <button className="px-4 py-2 text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors">Past Trips</button>
        </div>
      </div>
      
      <div className="space-y-4">
        {bookings.length === 0 ? (
            <div className="bg-white p-20 rounded-[48px] border border-gray-100 text-center space-y-4">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><line x1="12" y1="22" x2="12" y2="12"></line><path d="M9 12h6"></path><path d="M12 9v6"></path></svg>
                </div>
                <p className="text-xl font-black text-gray-300 uppercase tracking-widest italic">No Experience History</p>
                <p className="text-sm text-gray-500">Your future appointments and ambulance requests will appear here.</p>
            </div>
        ) : (
          bookings.map(b => (
            <div key={b.id} className="bg-white p-8 rounded-[40px] border border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 group hover:shadow-2xl transition-all duration-500">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-gray-50 rounded-3xl flex items-center justify-center group-hover:bg-[#1B4332] transition-colors shrink-0">
                        {b.type.includes('Ambulance') ? (
                          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#1B4332] group-hover:text-white transition-colors"><path d="M10 10H6" /><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11 a1 1 0 0 0 1 1h2" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684 -.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539 -3.076A1 1 0 0 0 16.382 8H14" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#1B4332] group-hover:text-white transition-colors"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><line x1="12" y1="22" x2="12" y2="12"></line><path d="M9 12h6"></path><path d="M12 9v6"></path></svg>
                        )}
                    </div>
                    <div>
                        <h4 className="text-xl font-black text-[#1B4332]">{b.hospital}</h4>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{b.type} • {b.date}</p>
                    </div>
                </div>
                <div className="flex items-center justify-between w-full md:w-auto md:justify-end gap-8 mt-4 md:mt-0">
                    <span className="px-5 py-2 bg-green-50 text-green-600 text-[10px] font-black rounded-full uppercase tracking-widest">{b.status}</span>
                    <button className="w-12 h-12 rounded-2xl border border-gray-100 flex items-center justify-center text-gray-400 hover:text-green-600 hover:bg-green-50 transition-all shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>
                    </button>
                </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
