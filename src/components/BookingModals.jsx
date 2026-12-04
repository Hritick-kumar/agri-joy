import React, { useState } from 'react';
import { ArrowRight, CheckCircle, Download, FileCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function CourseEnrollForm({ courseTitle, price }) {
  const { setModalContent, openWhatsApp } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setModalContent({
      title: `Slot Reserved for ${name}!`,
      body: (
        <div className="text-center py-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8" />
          </div>
          <p className="text-xs text-slate-600 mb-6">
            Provisional admission for <strong>{courseTitle}</strong> ({price}) has been confirmed. Our team has dispatched the course itinerary and batch details to +91 {phone}.
          </p>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => openWhatsApp(`Course Enrollment Confirmed: ${courseTitle} (${name})`)}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase"
            >
              Confirm on WhatsApp
            </button>
            <button
              onClick={() => setModalContent(null)}
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase"
            >
              Close
            </button>
          </div>
        </div>
      ),
    });
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl font-extrabold text-emerald-700">{price}</span>
        <span className="text-xs text-slate-500">(All inclusive with spawn & certificate)</span>
      </div>
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
            placeholder="e.g. Ramesh Patil"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">WhatsApp Mobile Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            pattern="[0-9]{10}"
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
            placeholder="10-digit number"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">City & State</label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm"
            placeholder="e.g. Nashik, MH"
            required
          />
        </div>
        <button
          type="submit"
          className="w-full mt-2 py-3 rounded-xl bg-agri-700 hover:bg-agri-800 text-white font-bold text-sm flex items-center justify-center gap-2"
        >
          <span>Confirm Seat & Get Joining Instructions</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}

export function DprDownloadForm({ docLabel = 'Feasibility Report & Subsidy Guide PDF' }) {
  const { setModalContent } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setModalContent({
      title: 'Document Dispatched!',
      body: (
        <div className="text-center py-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <FileCheck className="w-8 h-8" />
          </div>
          <p className="text-xs text-slate-600 mb-6">
            Thank you, <strong>{name}</strong>. The {docLabel} has been dispatched to WhatsApp number +91 {phone}.
          </p>
          <button
            onClick={() => setModalContent(null)}
            className="w-full py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase"
          >
            Close
          </button>
        </div>
      ),
    });
  };

  return (
    <div>
      <p className="text-xs text-slate-600 mb-4">
        Includes 10-page financial projection, equipment cost breakdown, HVAC refrigeration specs, and NABARD/NHB loan checklist.
      </p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs"
          placeholder="Full Name"
          required
        />
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          pattern="[0-9]{10}"
          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs"
          placeholder="10-digit WhatsApp Number"
          required
        />
        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" /> Send PDF to WhatsApp
        </button>
      </form>
    </div>
  );
}
