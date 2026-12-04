import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageCircle, CheckCircle, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COMPANY_INFO, FAQS } from '../data/siteData';

export default function Contact() {
  const { setModalContent, openWhatsApp } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [interest, setInterest] = useState('Commercial Mushroom Training');
  const [land, setLand] = useState('');
  const [message, setMessage] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const submittedName = name;
    const submittedPhone = phone;
    const submittedInterest = interest;

    setName('');
    setPhone('');
    setEmail('');
    setCity('');
    setLand('');
    setMessage('');

    setModalContent({
      title: 'Request Received!',
      body: (
        <div className="text-center py-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8" />
          </div>
          <p className="text-xs text-slate-600 mb-6">
            Thank you, <strong>{submittedName}</strong>. Your inquiry regarding <strong>{submittedInterest}</strong> has been logged. Our agronomy team will connect with you at +91 {submittedPhone} shortly.
          </p>
          <button
            onClick={() => setModalContent(null)}
            className="w-full py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase"
          >
            Done
          </button>
        </div>
      ),
    });
  };

  return (
    <div>
      {/* Header Banner */}
      <section className="gradient-agri text-white py-16 relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider mb-3">
            Connect With Our Team
          </span>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl leading-tight">
            Let's Build Your Commercial Agri Venture
          </h1>
          <p className="text-slate-300 mt-3 text-base sm:text-lg">
            Have questions about mushroom farming batches, bulk organic khad shipments, or NABARD detailed project reports? We are here to help.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs uppercase font-extrabold tracking-wider text-agri-700">
                  Official Channels
                </span>
                <h2 className="font-heading font-bold text-3xl text-slate-900 mt-1">Get in Touch</h2>
                <p className="text-xs text-slate-600 mt-2">
                  Visit our R&D facility, reach out by phone, or message our agronomists directly on WhatsApp.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-bold uppercase">Phone & WhatsApp Helpline</div>
                  <div className="text-base font-bold text-slate-900 mt-0.5">
                    {COMPANY_INFO.phone} / {COMPANY_INFO.secondaryPhone}
                  </div>
                  <div className="text-[11px] text-emerald-700 mt-0.5">{COMPANY_INFO.timings}</div>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-bold uppercase">Email Correspondence</div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5">{COMPANY_INFO.email}</div>
                  <div className="text-sm font-bold text-slate-900">{COMPANY_INFO.salesEmail}</div>
                </div>
              </div>

              <div className="p-6 rounded-3xl bg-slate-50 border border-slate-200 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-bold uppercase">Corporate & R&D Campus</div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5">{COMPANY_INFO.legalName}</div>
                  <div className="text-xs text-slate-600 mt-0.5">{COMPANY_INFO.address}</div>
                </div>
              </div>

              <button
                onClick={() => openWhatsApp('Direct Contact Page')}
                className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition"
              >
                <MessageCircle className="w-5 h-5" /> Start Instant WhatsApp Chat
              </button>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7 bg-slate-50 p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm">
              <h3 className="font-heading font-bold text-2xl text-slate-900 mb-2">
                Send an Enquiry or Schedule a Visit
              </h3>
              <p className="text-xs text-slate-600 mb-6">
                Whether you want to enroll in the upcoming training batch, request wholesale vermicompost, or plan a turnkey farm.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800"
                      placeholder="e.g. Rahul Sharma"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Mobile / WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      pattern="[0-9]{10}"
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800"
                      placeholder="10-digit number"
                      required
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800"
                      placeholder="rahul@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">State & City *</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800"
                      placeholder="e.g. Indore, MP"
                      required
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Interest *</label>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800"
                    >
                      <option value="Commercial Mushroom Training">Commercial Mushroom Training</option>
                      <option value="Turnkey AC Mushroom Shed Setup">Turnkey AC Mushroom Shed Setup</option>
                      <option value="Wholesale Vermicompost / Organic Khad">Wholesale Vermicompost / Organic Khad</option>
                      <option value="Mushroom Spawn Bulk Order">Mushroom Spawn Bulk Order</option>
                      <option value="NABARD Subsidy DPR Consultation">NABARD Subsidy DPR Consultation</option>
                      <option value="Schedule an In-Person Farm Visit">Schedule an In-Person Farm Visit</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Available Shed / Land Area
                    </label>
                    <input
                      type="text"
                      value={land}
                      onChange={(e) => setLand(e.target.value)}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800"
                      placeholder="e.g. 500 sq ft room / 1 acre"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Message or Query</label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800"
                    placeholder="Tell us about your project timeline or any specific requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-agri-700 hover:bg-agri-800 text-white font-extrabold text-xs uppercase tracking-wider transition shadow-md"
                >
                  Submit Consultation Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive FAQ Accordion */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs uppercase font-extrabold tracking-wider text-agri-700">Got Questions?</span>
            <h2 className="font-heading font-bold text-3xl text-slate-900 mt-1">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-900 hover:bg-slate-50 transition"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
