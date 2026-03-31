import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import HospitalSearchAndGrid from './components/HospitalSearchAndGrid';
import { TrustLogos, ResourceMobility } from './components/StaticSections';
import { FeaturesSection, HowItWorks, ImpactSection } from './components/FeaturesSections';
import { TestimonialsSection, PricingSection, CTASection, FAQSection, Footer } from './components/ContentSections';
import { SignInModal, SignUpModal } from './components/Modals';
import Chatbot from './components/Chatbot';

function App() {
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });
  const toastTimerRef = useRef(null);

  // Toast
  const showToast = (message, type = 'success') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ show: true, message, type });
    toastTimerRef.current = setTimeout(() => setToast({ show: false, message: '', type: '' }), 3000);
  };

  // Back to top
  useEffect(() => {
    const handler = () => setShowBackToTop(window.scrollY > 600);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Scroll reveal
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close modals on Escape
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') { setShowSignIn(false); setShowSignUp(false); }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const switchToSignUp = () => { setShowSignIn(false); setShowSignUp(true); };
  const switchToSignIn = () => { setShowSignUp(false); setShowSignIn(true); };

  return (
    <div className="font-sans bg-[#FDFCF7] text-[#1A2518]">
      <Navbar onOpenSignIn={() => setShowSignIn(true)} />
      <HeroSection />
      <HospitalSearchAndGrid />
      <TrustLogos />
      <ResourceMobility />
      <FeaturesSection />
      <HowItWorks />
      <ImpactSection />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />
      <FAQSection />
      <Footer showToast={showToast} />

      {/* Back to Top */}
      {showBackToTop && (
        <button onClick={scrollToTop} id="backToTopBtn"
          className="fixed bottom-8 left-8 z-40 w-12 h-12 bg-[#1B4332] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#2D6A4F] transition-all hover:-translate-y-1">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 15l7-7 7 7" /></svg>
        </button>
      )}

      {/* Modals */}
      <SignInModal isOpen={showSignIn} onClose={() => setShowSignIn(false)} onSwitchToSignUp={switchToSignUp} showToast={showToast} />
      <SignUpModal isOpen={showSignUp} onClose={() => setShowSignUp(false)} onSwitchToSignIn={switchToSignIn} showToast={showToast} />

      {/* Chatbot */}
      <Chatbot />

      {/* Toast */}
      <div id="toast" className={`toast ${toast.show ? 'show' : ''}`}>{toast.message}</div>
    </div>
  );
}

export default App;
