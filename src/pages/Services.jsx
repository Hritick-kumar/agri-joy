import React, { useState, useRef } from 'react';
import {
  Building,
  SunMedium,
  FileSpreadsheet,
  Droplets,
  FlaskConical,
  Recycle,
  Check,
  Calendar,
  CheckCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AGRI_SERVICES } from '../data/siteData';

const SERVICE_ICONS = {
  shed: Building,
  polyhouse: SunMedium,
  dpr: FileSpreadsheet,
  irrigation: Droplets,
  testing: FlaskConical,
  'vermi-unit': Recycle,
};

export default function Services() {
  const { setModalContent } = useApp();
  const formRef = useRef(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedService, setSelectedService] = useState(AGRI_SERVICES[0].selectValue);
  const [landArea, setLandArea] = useState('');
  const [budget, setBudget] = useState('₹5 Lakh - ₹15 Lakh');

  const jumpToForm = (serviceValue) => {
    setSelectedService(serviceValue);
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleConsultSubmit = (e) => {
    e.preventDefault();
    const submittedName = name;
    const submittedPhone = phone;
    const submittedService = selectedService;

    setName('');
    setPhone('');
    setLandArea('');

    setModalContent({
      title: 'Consultation Scheduled!',
      body: (
        <div className="text-center py-4">
          <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8" />
          </div>
          <p className="text-xs text-slate-600 mb-6">
            Thank you, <strong>{submittedName}</strong>. Our senior project engineer has been assigned to your file for <strong>{submittedService}</strong>. We will contact you at +91 {submittedPhone} with project schematics.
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
      {/* Hero */}
      <section className="gradient-agri text-white py-20 relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-bold uppercase tracking-wider mb-4">
            Full-Lifecycle Project Support
          </span>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl leading-tight">
            Turnkey Agricultural Engineering & Subsidy Consultancy
          </h1>
          <p className="text-slate-300 mt-4 text-base sm:text-lg leading-relaxed">
            From civil layout and HVAC chillers to bankable Detailed Project Reports (DPR) and National Horticulture Board (NHB) subsidies, we build commercial farm infrastructure that yields maximum ROI.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {AGRI_SERVICES.map((srv) => {
              const Icon = SERVICE_ICONS[srv.id] || Building;
              return (
                <div
                  key={srv.id}
                  className="bg-slate-50 p-8 rounded-3xl border border-slate-200 card-hover flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-14 h-14 rounded-2xl ${srv.iconBg} flex items-center justify-center mb-6`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className={`text-xs font-bold uppercase ${srv.tagColor}`}>{srv.tag}</span>
                    <h3 className="font-heading font-bold text-xl text-slate-900 mt-1 mb-3">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-slate-600 mb-6 leading-relaxed">{srv.desc}</p>
                    <ul className="text-xs text-slate-700 space-y-2 mb-6">
                      {srv.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    onClick={() => jumpToForm(srv.selectValue)}
                    className={`w-full py-2.5 rounded-xl ${srv.btnColor} text-white font-bold text-xs uppercase tracking-wider transition`}
                  >
                    {srv.cta}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section ref={formRef} className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-800/90 rounded-3xl p-8 sm:p-12 border border-slate-700 shadow-2xl">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">
                Direct Senior Agronomist Access
              </span>
              <h3 className="font-heading font-bold text-3xl text-white mt-1">
                Book an Agri Consultancy Session
              </h3>
              <p className="text-xs text-slate-400 mt-2">
                Fill in your land size and project vision. Our technical director will schedule a 30-minute one-on-one feasibility review.
              </p>
            </div>

            <form onSubmit={handleConsultSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white"
                    placeholder="e.g. Anand Deshmukh"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">WhatsApp / Phone Number *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    pattern="[0-9]{10}"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white"
                    placeholder="10-digit mobile number"
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Service Required *</label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white"
                  >
                    {AGRI_SERVICES.map((s) => (
                      <option key={s.id} value={s.selectValue}>
                        {s.selectValue}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Available Land / Plot Size</label>
                  <input
                    type="text"
                    value={landArea}
                    onChange={(e) => setLandArea(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white"
                    placeholder="e.g. 1000 sq ft shed / 2 acres land"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Project Budget Range</label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white"
                >
                  <option value="₹5 Lakh - ₹15 Lakh">₹5 Lakh - ₹15 Lakh (Small Commercial / Pilot)</option>
                  <option value="₹15 Lakh - ₹35 Lakh">₹15 Lakh - ₹35 Lakh (Medium Enterprise with Subsidy)</option>
                  <option value="₹35 Lakh - ₹1 Crore">₹35 Lakh - ₹1 Crore (Commercial AC Facility)</option>
                  <option value="Above ₹1 Crore">Above ₹1 Crore (Mega Agri Infrastructure)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-agri-600 hover:from-emerald-400 hover:to-agri-500 text-slate-950 font-extrabold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Schedule Feasibility Consultation</span>
                <Calendar className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
