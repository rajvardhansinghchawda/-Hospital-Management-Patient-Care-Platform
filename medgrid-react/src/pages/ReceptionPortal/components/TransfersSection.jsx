import React, { useState, useEffect, useCallback } from 'react';
import { getIcon } from '../../../utils/icons';
import { apiFetch } from '../../../utils/auth';

export default function TransfersSection({ state, setPortalState }) {
  const [activeTab, setActiveTab] = useState('outgoing');

  // ── Outgoing state ─────────────────────────────────────────────────────────
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [selectedHospitalId, setSelectedHospitalId] = useState('');
  const [wardType, setWardType] = useState('general');
  const [reason, setReason] = useState('');
  const [nearbyHospitals, setNearbyHospitals] = useState([]);
  const [sendingTransfer, setSendingTransfer] = useState(false);
  const [outError, setOutError] = useState('');
  const [outSuccess, setOutSuccess] = useState('');

  // ── Incoming state ─────────────────────────────────────────────────────────
  const [incomingTransfers, setIncomingTransfers] = useState([]);
  const [loadingIncoming, setLoadingIncoming] = useState(false);
  const [actioningId, setActioningId] = useState(null);

  // ── Fetch nearby hospitals on mount ───────────────────────────────────────
  useEffect(() => {
    apiFetch('/api/hospitals/nearby/')
      .then(r => r.json())
      .then(data => setNearbyHospitals(Array.isArray(data) ? data : []))
      .catch(console.error);
  }, []);

  // ── Poll incoming transfers ────────────────────────────────────────────────
  const fetchIncoming = useCallback(() => {
    setLoadingIncoming(true);
    apiFetch('/api/transfers/incoming/')
      .then(r => r.json())
      .then(data => { setIncomingTransfers(Array.isArray(data) ? data : []); })
      .catch(console.error)
      .finally(() => setLoadingIncoming(false));
  }, []);

  useEffect(() => {
    if (activeTab === 'incoming') {
      fetchIncoming();
      const interval = setInterval(fetchIncoming, 15000); // refresh every 15s
      return () => clearInterval(interval);
    }
  }, [activeTab, fetchIncoming]);

  // ── Send outgoing transfer request ─────────────────────────────────────────
  const handleSendTransfer = async () => {
    setOutError('');
    setOutSuccess('');
    if (!selectedPatientId) return setOutError('Select a patient first.');
    if (!selectedHospitalId) return setOutError('Select a target hospital first.');

    setSendingTransfer(true);
    try {
      const res = await apiFetch('/api/transfers/request/', {
        method: 'POST',
        body: JSON.stringify({
          patientId: selectedPatientId,
          toHospitalId: selectedHospitalId,
          wardType,
          reason,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setOutSuccess(`Transfer request sent! The target hospital will be notified.`);
        // Optimistically remove patient from local bed map
        const patient = state.patients.find(p => String(p.id) === String(selectedPatientId));
        setPortalState(prev => ({
          ...prev,
          activity: [
            { id: Date.now(), time: 'Just now', msg: `Transfer OUT requested for ${patient?.name}`, type: 'emergency' },
            ...prev.activity
          ]
        }));
        setSelectedPatientId('');
        setSelectedHospitalId('');
        setReason('');
      } else {
        setOutError(data.detail || 'Transfer request failed.');
      }
    } catch (e) {
      setOutError('Network error. Please try again.');
    } finally {
      setSendingTransfer(false);
    }
  };

  // ── Accept incoming transfer ───────────────────────────────────────────────
  const handleAccept = async (transferId) => {
    setActioningId(transferId);
    try {
      const res = await apiFetch(`/api/transfers/${transferId}/accept/`, { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        alert(`✅ Transfer accepted! Patient assigned to ${data.bed}.`);
        fetchIncoming();
        // Also trigger a state refresh so the beds section updates
        setPortalState(prev => ({
          ...prev,
          _refresh: Date.now()
        }));
      } else {
        alert(`❌ ${data.detail}`);
      }
    } catch (e) {
      alert('Network error.');
    } finally {
      setActioningId(null);
    }
  };

  // ── Reject incoming transfer ───────────────────────────────────────────────
  const handleReject = async (transferId, patientName) => {
    if (!window.confirm(`Reject transfer for ${patientName}?`)) return;
    setActioningId(transferId);
    try {
      const res = await apiFetch(`/api/transfers/${transferId}/reject/`, { method: 'POST' });
      if (res.ok) {
        fetchIncoming();
      } else {
        const data = await res.json();
        alert(`Error: ${data.detail}`);
      }
    } catch (e) {
      alert('Network error.');
    } finally {
      setActioningId(null);
    }
  };

  const conditionColor = (c) => ({
    critical: 'bg-red-100 text-red-700',
    stable: 'bg-green-100 text-green-700',
    recovering: 'bg-blue-100 text-blue-700',
  }[c] || 'bg-gray-100 text-gray-600');

  return (
    <section className="space-y-12 animate-[fadeIn_0.5s_ease-out]">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div className="space-y-2">
          <h2 className="text-4xl font-black text-[#1B4332] hero-heading italic">Transfer Coordination</h2>
          <p className="text-gray-400 font-medium">Inter-hospital patient transfer management.</p>
        </div>
        <div className="flex bg-white p-2 rounded-[32px] border border-gray-100 shadow-sm">
          <button
            onClick={() => setActiveTab('outgoing')}
            className={`px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === 'outgoing' ? 'bg-[#1B4332] text-white' : 'hover:bg-gray-50'
            }`}
          >
            Outgoing Request
          </button>
          <button
            onClick={() => setActiveTab('incoming')}
            className={`relative px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
              activeTab === 'incoming' ? 'bg-[#1B4332] text-white' : 'hover:bg-gray-50'
            }`}
          >
            Incoming Traffic
            {incomingTransfers.length > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center">
                {incomingTransfers.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* ── OUTGOING TAB ── */}
      {activeTab === 'outgoing' && (
        <div className="animate-[fadeIn_0.3s_ease-out] grid lg:grid-cols-[1fr_420px] gap-12">

          {/* Nearby hospitals list */}
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-[#1B4332] hero-heading italic">Available Network Nodes</h3>
            {nearbyHospitals.length === 0 ? (
              <p className="text-gray-400 italic">Scanning geographical clusters...</p>
            ) : nearbyHospitals.map(h => (
              <div
                key={h.id}
                onClick={() => setSelectedHospitalId(String(h.id))}
                className={`bg-white p-6 rounded-[40px] border-2 flex items-center justify-between group hover:shadow-xl transition-all cursor-pointer ${
                  String(selectedHospitalId) === String(h.id)
                    ? 'border-[#1B4332] shadow-lg'
                    : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                <div className="flex items-center gap-5">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all ${
                    String(selectedHospitalId) === String(h.id)
                      ? 'bg-[#1B4332] text-white'
                      : 'bg-gray-50 text-[#1B4332] group-hover:bg-[#1B4332] group-hover:text-white'
                  }`}>
                    <span dangerouslySetInnerHTML={{ __html: getIcon('hospital', 28) }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-lg font-black text-[#1B4332]">{h.name}</h4>
                      {String(selectedHospitalId) === String(h.id) && (
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[9px] font-black rounded-full">SELECTED</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-400 font-medium mt-0.5">
                      {h.dist != null ? `${h.dist} km away` : 'Distance unknown'} •{' '}
                      <span className={h.general > 0 ? 'text-green-600' : 'text-red-400'}>
                        {h.general} General
                      </span>{' '}·{' '}
                      <span className={h.icu > 0 ? 'text-orange-500' : 'text-red-400'}>
                        {h.icu} ICU
                      </span> available
                    </p>
                  </div>
                </div>
                <div className="text-[#1B4332] text-xs font-black">
                  {String(selectedHospitalId) === String(h.id) ? '✓ SELECTED' : 'SELECT →'}
                </div>
              </div>
            ))}
          </div>

          {/* Transfer Console */}
          <div className="bg-white p-10 rounded-[48px] border border-gray-100 shadow-2xl space-y-6 sticky top-32 h-fit">
            <h3 className="text-xl font-black text-[#1B4332]">Transfer Console</h3>

            {/* Patient select */}
            <div className="p-5 bg-gray-50 rounded-3xl border border-gray-100 space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Source Patient</label>
              <select
                value={selectedPatientId}
                onChange={e => setSelectedPatientId(e.target.value)}
                className="w-full bg-transparent font-black text-[#1B4332] outline-none cursor-pointer"
              >
                <option value="">— Select Patient —</option>
                {state.patients.filter(p => p.status === 'admitted').map(p => (
                  <option key={p.id} value={p.id}>
                    {p.name} · {p.condition}
                  </option>
                ))}
              </select>
            </div>

            {/* Target hospital (readonly — driven by clicking a card) */}
            <div className="p-5 bg-gray-50 rounded-3xl border border-gray-100 space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Target Hospital</label>
              <p className="font-black text-[#1B4332] text-sm">
                {selectedHospitalId
                  ? (nearbyHospitals.find(h => String(h.id) === String(selectedHospitalId))?.name || '—')
                  : <span className="text-gray-400 font-medium italic">Click a hospital card ←</span>
                }
              </p>
            </div>

            {/* Ward type */}
            <div className="p-5 bg-gray-50 rounded-3xl border border-gray-100 space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Required Ward</label>
              <select
                value={wardType}
                onChange={e => setWardType(e.target.value)}
                className="w-full bg-transparent font-black text-[#1B4332] outline-none cursor-pointer"
              >
                <option value="general">General</option>
                <option value="icu">ICU</option>
                <option value="emergency">Emergency</option>
              </select>
            </div>

            {/* Reason */}
            <div className="p-5 bg-gray-50 rounded-3xl border border-gray-100 space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Transfer Reason</label>
              <textarea
                value={reason}
                onChange={e => setReason(e.target.value)}
                placeholder="Requires specialized care..."
                rows={3}
                className="w-full bg-transparent text-sm font-medium text-gray-700 outline-none resize-none"
              />
            </div>

            {outError && <p className="text-red-500 text-xs font-bold px-2">{outError}</p>}
            {outSuccess && <p className="text-green-600 text-xs font-bold px-2">{outSuccess}</p>}

            <button
              onClick={handleSendTransfer}
              disabled={sendingTransfer}
              className="w-full bg-blue-600 disabled:opacity-50 text-white py-5 rounded-3xl font-black shadow-xl hover:-translate-y-1 transition-all"
            >
              {sendingTransfer ? 'SENDING REQUEST...' : 'REQUEST INTER-HOSPITAL TRANSFER'}
            </button>
          </div>
        </div>
      )}

      {/* ── INCOMING TAB ── */}
      {activeTab === 'incoming' && (
        <div className="animate-[fadeIn_0.3s_ease-out] space-y-8">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-black text-[#1B4332] hero-heading italic">
              Incoming Transfer Requests
              {incomingTransfers.length > 0 && (
                <span className="ml-3 px-3 py-1 bg-red-100 text-red-600 text-sm rounded-full">{incomingTransfers.length} Pending</span>
              )}
            </h3>
            <button
              onClick={fetchIncoming}
              className="px-6 py-2.5 bg-[#1B4332] text-white rounded-full text-xs font-black hover:scale-105 transition-all"
            >
              {loadingIncoming ? 'REFRESHING...' : '↻ REFRESH'}
            </button>
          </div>

          {loadingIncoming && incomingTransfers.length === 0 ? (
            <div className="py-20 text-center text-gray-400 font-black uppercase tracking-widest animate-pulse">
              Scanning network...
            </div>
          ) : incomingTransfers.length === 0 ? (
            <div className="bg-white rounded-[48px] border border-gray-100 shadow-sm min-h-[350px] flex items-center justify-center">
              <div className="text-center space-y-4 p-12">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300">
                  <span dangerouslySetInnerHTML={{ __html: getIcon('ambulance', 32) }} />
                </div>
                <h4 className="text-2xl font-black text-[#1B4332]">No Incoming Requests</h4>
                <p className="text-gray-400 max-w-sm mx-auto">No hospitals are currently requesting to transfer patients to your facility.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {incomingTransfers.map(t => (
                <div key={t.id} className="bg-white rounded-[40px] border-2 border-orange-200 p-8 space-y-6 shadow-sm hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-5">
                      <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center">
                        <span className="text-2xl">🏥</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-3 flex-wrap">
                          <h4 className="text-xl font-black text-[#1B4332]">{t.patientName}</h4>
                          <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${conditionColor(t.patientCondition)}`}>
                            {t.patientCondition}
                          </span>
                          <span className="px-3 py-1 bg-orange-100 text-orange-700 text-[9px] font-black uppercase rounded-full">
                            PENDING
                          </span>
                        </div>
                        <p className="text-sm text-gray-500 font-medium mt-1">
                          Age {t.patientAge} · From <strong>{t.fromHospital}</strong> · Requesting <strong>{t.wardType.toUpperCase()}</strong> bed
                        </p>
                        {t.reason && (
                          <p className="text-xs text-gray-400 italic mt-1">"{t.reason}"</p>
                        )}
                        <p className="text-[10px] text-gray-300 font-bold mt-2 uppercase tracking-widest">
                          Received: {new Date(t.requestedAt).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-4 pt-2 border-t border-gray-50">
                    <button
                      onClick={() => handleAccept(t.id)}
                      disabled={actioningId === t.id}
                      className="flex-1 bg-green-600 disabled:opacity-50 text-white py-4 rounded-2xl font-black text-sm hover:bg-green-700 hover:-translate-y-0.5 transition-all"
                    >
                      {actioningId === t.id ? 'Processing...' : '✓ ACCEPT PATIENT'}
                    </button>
                    <button
                      onClick={() => handleReject(t.id, t.patientName)}
                      disabled={actioningId === t.id}
                      className="flex-1 bg-red-50 disabled:opacity-50 text-red-600 border border-red-200 py-4 rounded-2xl font-black text-sm hover:bg-red-100 hover:-translate-y-0.5 transition-all"
                    >
                      ✕ REJECT
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
