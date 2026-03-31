import React, { useState } from 'react';

const testimonials = [
  { quote: '"MedGrid reduced our ER-to-ICU transfer time by 18 minutes. In cardiac cases, those minutes are the difference between recovery and loss."', name: 'Dr. Sarah Chen', role: 'Chief of Surgery, St. Jude Medical', img: 'https://i.pravatar.cc/100?u=dr1', dark: false },
  { quote: '"The equipment marketplace is a game changer. We sourced two ventilators from a neighboring clinic in under an hour during a peak surge."', name: 'James Miller', role: 'Hospital Administrator, Metro General', img: 'https://i.pravatar.cc/100?u=admin1', dark: false },
  { quote: '"Finally, a dashboard that looks like it belongs in 2026. The UI is intuitive enough that our IT team didn\'t need to run a week of training."', name: 'Elena Rodriguez', role: 'City Health Coordinator', img: 'https://i.pravatar.cc/100?u=city1', dark: false },
  { quote: '"Connecting our rural clinic to the central city grid means our patients finally have instant access to specialist transport when it counts."', name: 'Dr. Thomas Wright', role: 'Lead Physician, Valey Care Clinics', img: 'https://i.pravatar.cc/100?u=doc4', dark: true },
];

export function TestimonialsSection() {
  const allTestimonials = [...testimonials, ...testimonials]; // duplicate for loop
  return (
    <section id="testimonials" className="reveal max-w-[1440px] mx-auto px-8 py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl mb-4">Trusted by the Frontline</h2>
        <p className="text-gray-600">Real outcomes from the administrators and doctors using MedGrid daily.</p>
      </div>
      <div className="relative overflow-hidden -mx-8 px-8">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none"></div>
        <div className="testimonial-track py-4">
          {allTestimonials.map((t, i) => (
            <div key={i} className={`testimonial-card-width ${t.dark ? 'bg-[#1B4332] hover:bg-[#153426]' : 'bg-[#FDFCF7] hover:border-black/10'} p-8 rounded-2xl border border-black/5 flex flex-col justify-between transition-colors shadow-sm`}>
              <p className={`text-[17px] italic ${t.dark ? 'text-[#E9EDC9]' : 'text-[#1B4332]'} mb-8 leading-relaxed`}>{t.quote}</p>
              <div className="flex items-center gap-4">
                <img src={t.img} className={`w-12 h-12 rounded-full ${t.dark ? 'object-cover' : 'grayscale'}`} alt="" />
                <div>
                  <div className={`font-bold text-sm ${t.dark ? 'text-white' : ''}`}>{t.name}</div>
                  <div className={`text-xs ${t.dark ? 'text-white/70' : 'text-gray-500'} uppercase tracking-tighter`}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);
  return (
    <section id="pricing" className="reveal bg-white py-24 px-8 border-t border-black/5">
      <div className="max-w-[1200px] mx-auto text-center">
        <h2 className="text-4xl mb-8">Transparent Pricing</h2>
        <div className="flex items-center justify-center gap-4 mb-16">
          <span className="text-sm font-medium text-gray-500">Monthly</span>
          <button id="priceToggle" onClick={() => setIsAnnual(!isAnnual)} className="w-14 h-7 bg-[#1B4332] rounded-full p-1 relative transition-all">
            <div id="toggleDot" className={`w-5 h-5 bg-white rounded-full transition-all ${isAnnual ? 'translate-x-7' : 'translate-x-0'}`}></div>
          </button>
          <span className="text-sm font-medium text-[#1B4332]">Annual (Save 20%)</span>
        </div>
        <div className="grid md:grid-cols-3 gap-8 items-end">
          <div className="p-8 border border-gray-100 rounded-3xl text-left bg-[#FDFCF7]">
            <h4 className="font-bold mb-2">Starter</h4>
            <div className="text-3xl font-bold mb-6">$499<span className="text-sm font-normal text-gray-400">/mo</span></div>
            <ul className="space-y-4 mb-8 text-sm text-gray-600"><li>✓ 1 Hospital Location</li><li>✓ Live Bed Tracking</li><li>✓ Basic Analytics</li></ul>
            <button className="w-full py-3 rounded-full border border-[#1B4332] text-[#1B4332] font-semibold">Start Pilot</button>
          </div>
          <div className="p-8 border-2 border-[#1B4332] rounded-3xl text-left bg-white shadow-2xl relative scale-110 z-10">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#1B4332] text-[#FDFCF7] text-[10px] px-4 py-1 rounded-full uppercase font-bold tracking-widest">Most Popular</div>
            <h4 className="font-bold mb-2">Network</h4>
            <div className="text-4xl font-bold mb-6">$1,250<span className="text-sm font-normal text-gray-400">/mo</span></div>
            <ul className="space-y-4 mb-8 text-sm text-gray-700"><li>✓ Up to 20 Hospitals</li><li>✓ Equipment Marketplace</li><li>✓ AI Smart Matching</li><li>✓ 24/7 Priority Support</li></ul>
            <button className="w-full py-4 rounded-full bg-[#1B4332] text-white font-bold shadow-lg shadow-green-900/20">Get Started</button>
          </div>
          <div className="p-8 border border-gray-100 rounded-3xl text-left bg-[#FDFCF7]">
            <h4 className="font-bold mb-2">Enterprise</h4>
            <div className="text-3xl font-bold mb-6">Custom</div>
            <ul className="space-y-4 mb-8 text-sm text-gray-600"><li>✓ Unlimited Facilities</li><li>✓ Government-level SLA</li><li>✓ On-premise Deployment</li></ul>
            <button className="w-full py-3 rounded-full border border-[#1B4332] text-[#1B4332] font-semibold">Contact Sales</button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="reveal px-8 py-20">
      <div className="max-w-[1440px] mx-auto bg-[#1B4332] rounded-[40px] p-12 md:p-24 text-center text-[#FDFCF7] relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-4xl md:text-5xl mb-6 text-white leading-tight">Ready to save more lives?</h2>
          <p className="text-lg opacity-80 mb-10 max-w-xl mx-auto">Join the network of 200+ hospitals transforming emergency care coordination. Free pilots available for municipal health departments.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-[#1B4332] px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all">Request a demo →</button>
            <button className="border border-white/30 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10">Talk to our team</button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#2D6A4F] blur-[100px] rounded-full -mr-20 -mt-20"></div>
      </div>
    </section>
  );
}

const faqData = [
  { q: 'Is MedGrid HIPAA compliant?', a: 'Absolutely. MedGrid is fully HIPAA compliant with end-to-end encryption, BAA agreements, audit logging, and SOC 2 Type II certification. All patient data is encrypted at rest and in transit using AES-256.' },
  { q: 'How long does integration take?', a: 'Most hospitals are live within 3-5 business days. Our team handles the EMR/EHR integration via standard HL7 FHIR APIs. Dedicated onboarding support is included for all plans.' },
  { q: 'Can we use MedGrid with our existing EMR system?', a: 'Yes! MedGrid integrates seamlessly with all major EMR/EHR systems including Epic, Cerner, MEDITECH, and Allscripts. Our API-first approach ensures zero disruption to your existing workflows.' },
  { q: 'What happens during a mass casualty event?', a: 'City Coordinators can activate Emergency Mode, which instantly alerts all hospitals and dispatchers, prioritizes ICU bed allocation, and enables fastest-route ambulance dispatching across the entire network.' },
  { q: 'Is there a free trial available?', a: 'Yes — we offer a full 30-day pilot for qualifying hospitals and municipal health departments. No credit card required. Contact our team to get started.' },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);
  const toggleFaq = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section id="faq" className="reveal max-w-4xl mx-auto px-8 py-24">
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-1 rounded-full bg-[#E9EDC9] text-[#1B4332] text-xs font-bold tracking-widest uppercase mb-4">Support</span>
        <h2 className="text-4xl mb-4">Frequently Asked Questions</h2>
        <p className="text-gray-600">Everything you need to know about MedGrid</p>
      </div>
      <div className="space-y-4" id="faqContainer">
        {faqData.map((item, i) => (
          <div key={i} className={`faq-item border border-black/5 rounded-2xl overflow-hidden bg-white ${openIndex === i ? 'open' : ''}`}>
            <button className="faq-toggle w-full text-left px-8 py-5 flex items-center justify-between" onClick={() => toggleFaq(i)}>
              <span className="font-semibold text-[#1B4332]">{item.q}</span>
              <span className="faq-icon text-xl text-gray-400 transition-transform">+</span>
            </button>
            {openIndex === i && (
              <div className="faq-answer px-8 pb-5 text-gray-600 text-sm leading-relaxed">{item.a}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Footer({ showToast }) {
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    showToast('Subscribed successfully!');
    e.target.reset();
  };

  return (
    <footer className="bg-[#1B4332] text-white">
      <div className="max-w-[1440px] mx-auto px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#2D6A4F] rounded-full flex items-center justify-center"><span className="text-white font-bold">+</span></div>
              <span className="text-xl font-bold">MedGrid</span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed mb-6">Real-time healthcare resource coordination for hospitals, doctors, and emergency services.</p>
            <div className="flex gap-4">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition text-sm">𝕏</a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition text-sm">in</a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition text-sm">▶</a>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-6">Product</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li><a href="#features" className="hover:text-white transition">Features</a></li>
              <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition">Integrations</a></li>
              <li><a href="api_reference_docs.html" className="hover:text-white transition">API Docs</a></li>
              <li><a href="#" className="hover:text-white transition">Changelog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-6">Company</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li><a href="/about" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Careers</a></li>
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
              <li><a href="#" className="hover:text-white transition">Press Kit</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-white/40 mb-6">Stay Updated</h4>
            <p className="text-sm text-white/60 mb-4">Get the latest on healthcare coordination technology.</p>
            <form className="flex gap-2" onSubmit={handleNewsletterSubmit}>
              <input type="email" placeholder="you@email.com" className="flex-1 bg-white/10 border border-white/10 rounded-full px-4 py-2.5 text-sm text-white placeholder-white/40 outline-none focus:border-white/30 transition" required />
              <button type="submit" className="bg-white text-[#1B4332] px-5 py-2.5 rounded-full text-sm font-bold hover:bg-[#E9EDC9] transition">→</button>
            </form>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">© 2026 MedGrid Inc. All rights reserved.</p>
          <div className="flex gap-6 text-xs text-white/40">
            <a href="#" className="hover:text-white/70 transition">Privacy Policy</a>
            <a href="#" className="hover:text-white/70 transition">Terms of Service</a>
            <a href="#" className="hover:text-white/70 transition">Security</a>
            <a href="#" className="hover:text-white/70 transition">HIPAA Notice</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
