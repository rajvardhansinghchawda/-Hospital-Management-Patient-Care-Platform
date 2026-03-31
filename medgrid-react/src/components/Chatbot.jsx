import React, { useState, useRef, useEffect } from 'react';

function getBotReply(msg) {
  const lower = msg.toLowerCase();
  if (lower === 'icu beds' || lower.includes('icu')) return '<strong>47 free</strong> across 14 network hospitals. The closest facility with availability is Metro General (12 mins away). Shall I initiate a transfer request?';
  if (lower === 'transfers' || lower.includes('transfer')) return 'I can help with transfers. Are you looking to transfer a patient OUT of your facility, or IN from another facility?';
  if (lower === 'ambulance' || lower.includes('dispatch')) return 'I am connected to City EMS dispatch. There are currently 12 ALS ambulances and 4 BLS ambulances available in the active metro zone.';
  if (lower === 'equipment' || lower.includes('ventilator') || lower.includes('mri')) return 'Our resource sharing network tracks level-1 trauma equipment. What specific equipment are you looking to borrow or lend today?';
  if (lower === 'alerts' || lower.includes('notification')) return `You have 2 active alerts: <br>1. Metro General is approaching Code Yellow capacity. <br>2. Pending transfer request for Patient #8842.`;
  if (lower.includes('price') || lower.includes('cost')) return 'MedGrid operates on a scalable enterprise model starting at $499/mo per facility. Would you like me to connect you with sales for a custom network quote?';
  if (lower.includes('hipaa') || lower.includes('security') || lower.includes('compliant')) return 'Security is our top priority. MedGrid uses end-to-end zero-trust encryption and is fully HIPAA and SOC 2 Type II compliant. We never store patient PII in plaintext.';
  if (lower.includes('ehr') || lower.includes('emr') || lower.includes('epic') || lower.includes('cerner')) return 'We support seamless bidirectional API integration with Epic, Cerner, Meditech, and all major HL7 FHIR-compliant EHR systems. Implementation typically takes under 2 weeks.';
  if (lower.includes('hello') || lower.includes('hi')) return 'Hello! I\'m here to help. Feel free to ask about our integration process, security standards, or request a live demo!';
  return "That's a great question. Because MedGrid deployments are highly customized to your hospital network's size, I'd recommend booking a quick 15-minute demo with our integration specialists to discuss the details. Would you like the calendar link?";
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const chatRef = useRef(null);
  const recognitionRef = useRef(null);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      const rec = new SR();
      rec.continuous = false;
      rec.interimResults = false;
      rec.onresult = (event) => { setInputVal(event.results[0][0].transcript); setIsRecording(false); };
      rec.onerror = () => setIsRecording(false);
      rec.onend = () => setIsRecording(false);
      recognitionRef.current = rec;
    }
  }, []);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, isTyping]);

  const toggleChat = () => setIsOpen(!isOpen);

  const processMessage = (txt) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages(prev => [...prev, { text: txt, sender: 'user', time }]);
    setInputVal('');
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const reply = getBotReply(txt);
      const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setMessages(prev => [...prev, { text: reply, sender: 'bot', time: replyTime }]);
    }, 1500 + Math.random() * 1000);
  };

  const handleSubmit = (e) => { e.preventDefault(); if (inputVal.trim()) processMessage(inputVal.trim()); };
  const sendChip = (topic) => processMessage(topic);

  const toggleVoice = () => {
    if (!recognitionRef.current) { alert("Sorry, your browser doesn't support speech recognition."); return; }
    if (isRecording) { recognitionRef.current.stop(); setIsRecording(false); }
    else { recognitionRef.current.start(); setIsRecording(true); }
  };

  return (
    <div id="chatbot-container" className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div id="chatbot-window" className="w-80 sm:w-96 bg-white backdrop-blur-xl border border-gray-100 shadow-[0_20px_40px_-5px_rgba(0,0,0,0.15)] rounded-2xl mb-4 overflow-hidden" style={{ display: 'block', opacity: 1, pointerEvents: 'auto', transform: 'scale(1)' }}>
          <div className="bg-[#EAF5EC] text-[#1B4332] p-4 flex items-center justify-between rounded-t-2xl">
            <div className="flex items-center gap-3 pl-1">
              <div className="w-8 h-8 bg-[#1B4332] rounded-full flex items-center justify-center shadow-sm">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
              </div>
              <h4 className="font-bold text-[17px] tracking-tight">MedGrid AI</h4>
            </div>
            <button onClick={toggleChat} className="text-[#1B4332]/50 hover:text-[#1B4332] transition-colors pr-1">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div ref={chatRef} id="chat-messages" className="h-[360px] overflow-y-auto p-5 pb-2 space-y-5 bg-white">
            <div className="flex flex-wrap gap-2 mb-2">
              {['ICU beds', 'Transfers', 'Ambulance', 'Equipment', 'Alerts'].map(c => (
                <button key={c} onClick={() => sendChip(c)} className="px-4 py-1.5 bg-[#F0F8F1] border border-[#CDE5D2] rounded-full text-[13px] font-semibold text-[#1B4332] hover:bg-[#E2F1E4] transition-colors">{c}</button>
              ))}
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-[#EAF5EC] flex-none flex items-center justify-center mt-1">
                <div className="w-2.5 h-2.5 rounded-full border-[1.5px] border-[#1B4332]"></div>
              </div>
              <div className="bg-[#F6EFE7] px-4 py-3.5 rounded-2xl rounded-tl-[4px] max-w-[85%]">
                <p className="text-[15px] text-gray-800 leading-snug">Hi! Pick a topic or type your question.</p>
              </div>
            </div>
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-3 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                {m.sender === 'bot' && (
                  <div className="w-8 h-8 rounded-full bg-[#EAF5EC] flex-none flex items-center justify-center mt-1">
                    <div className="w-2.5 h-2.5 rounded-full border-[1.5px] border-[#1B4332]"></div>
                  </div>
                )}
                {m.sender === 'bot' ? (
                  <div className="bg-[#F6EFE7] px-4 py-3.5 rounded-2xl rounded-tl-[4px] max-w-[85%]">
                    <p className="text-[15px] text-gray-800 leading-snug" dangerouslySetInnerHTML={{ __html: m.text }}></p>
                    <span className="text-[10px] text-gray-400 mt-1.5 block">{m.time}</span>
                  </div>
                ) : (
                  <div className="bg-[#1B4332] text-white px-4 py-3.5 rounded-2xl rounded-tr-[4px] max-w-[85%] shadow-sm">
                    <p className="text-[15px] leading-snug">{m.text}</p>
                    <span className="text-[10px] text-green-100/70 mt-1.5 block text-right">{m.time}</span>
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-[#EAF5EC] flex-none flex items-center justify-center mt-1">
                  <div className="w-2.5 h-2.5 rounded-full border-[1.5px] border-[#1B4332]"></div>
                </div>
                <div className="bg-[#F6EFE7] px-4 py-3.5 rounded-2xl rounded-tl-[4px] max-w-[85%] flex items-center gap-1.5 h-[46px]">
                  <div className="w-1.5 h-1.5 bg-[#1B4332]/40 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-[#1B4332]/40 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></div>
                  <div className="w-1.5 h-1.5 bg-[#1B4332]/40 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
                </div>
              </div>
            )}
          </div>
          <div className="p-4 bg-white rounded-b-2xl border-t border-gray-50 mt-2">
            <form className="flex items-center gap-2" onSubmit={handleSubmit}>
              <div className="relative flex-1 flex items-center bg-[#F3F4F6] rounded-full">
                <input type="text" id="chat-input" placeholder={isRecording ? 'Listening...' : 'Type or pick a chip...'} value={inputVal} onChange={e => setInputVal(e.target.value)}
                  className="w-full bg-transparent border-none py-3.5 pl-5 pr-10 text-[15px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-0 transition-colors" />
                <button type="button" id="voice-btn" onClick={toggleVoice} title="Start Voice Dictation"
                  className={`absolute right-3 ${isRecording ? 'text-red-500 animate-pulse' : 'text-gray-400'} hover:text-green-600 transition-colors`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
                </button>
              </div>
              <button type="submit" className="w-[42px] h-[42px] rounded-full bg-[#1B4332] text-white flex items-center justify-center hover:bg-[#2D6A4F] transition-colors flex-none shrink-0 shadow-sm relative overflow-hidden group">
                <svg className="w-5 h-5 mr-0.5 relative z-10" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
              </button>
            </form>
          </div>
        </div>
      )}
      <button id="chatbot-toggle-btn" onClick={toggleChat}
        className="w-14 h-14 bg-[#1B4332] text-white rounded-full shadow-[0_10px_25px_-5px_rgba(27,67,50,0.5)] flex items-center justify-center hover:scale-110 hover:bg-[#2D6A4F] transition-all duration-300 relative group">
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border-2 border-[#1B4332]"></span>
        </span>
        {!isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        )}
      </button>
    </div>
  );
}
