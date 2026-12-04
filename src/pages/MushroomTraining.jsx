import React from 'react';
import {
  Check,
  Download,
  Sprout,
  Building2,
  Sun,
  Sparkles,
  Handshake,
  Truck,
  Tag,
  MessageCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TRAINING_COURSES, MUSHROOM_VARIETIES } from '../data/siteData';
import { CourseEnrollForm, DprDownloadForm } from '../components/BookingModals';

const VARIETY_ICONS = [Sprout, Building2, Sun, Sparkles];

export default function MushroomTraining() {
  const { setModalContent, openWhatsApp } = useApp();

  const handleBookCourse = (course) => {
    setModalContent({
      tag: 'Course Registration',
      title: course.title,
      body: <CourseEnrollForm courseTitle={course.title} price={course.price} />,
    });
  };

  const handleBrochure = () => {
    setModalContent({
      tag: 'Official Prospectus',
      title: 'Download 2026 Training Prospectus',
      body: <DprDownloadForm docLabel="2026 Training Prospectus PDF" />,
    });
  };

  return (
    <div>
      {/* Hero */}
      <section className="gradient-agri text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider">
                ISO 9001:2015 Accredited Training Center
              </span>
              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl leading-tight">
                Commercial Mushroom Cultivation Academy
              </h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
                Master commercial mycology with practical, in-shed training conducted by senior scientists. From low-cost Oyster mushrooms to automated climate-controlled Button mushroom facilities and medicinal Cordyceps labs.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="#courses"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-400 to-green-500 text-slate-950 font-extrabold text-sm shadow-lg hover:from-emerald-300 hover:to-green-400 transition"
                >
                  Explore Training Programs
                </a>
                <button
                  onClick={handleBrochure}
                  className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm backdrop-blur transition flex items-center gap-2"
                >
                  <Download className="w-4 h-4 text-emerald-300" /> Download Training Prospectus
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-agri-950/80 border border-emerald-500/30 rounded-3xl p-7 shadow-2xl space-y-4">
              <h3 className="font-heading font-bold text-xl text-white pb-3 border-b border-emerald-800">
                Why Train with Vyom Agri?
              </h3>
              <div className="space-y-3 text-xs text-slate-300">
                {[
                  ['100% Practical In-Shed Hands-On:', 'Inoculate bags and manage live compost beds.'],
                  ['Free Starter Kit:', '2kg Certified Pure Mother Spawn + Complete cultivation manual.'],
                  ['Market Buyback Linkages:', 'Contractual assistance to sell fresh & dry harvest to hotel chains and mandis.'],
                  ['NABARD Subsidy DPR:', 'Complete guidance on 40% government subsidy applications.'],
                ].map(([bold, rest]) => (
                  <div key={bold} className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4" />
                    </div>
                    <span>
                      <strong>{bold}</strong> {rest}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial Varieties */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase font-extrabold text-agri-700 bg-emerald-100 px-3 py-1 rounded-full">
              Cultivation Spectrum
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 mt-3">
              Commercial Varieties You Will Master
            </h2>
            <p className="text-slate-600 text-sm mt-3">
              From fast-growing low-capex species to high-value industrial and medicinal strains.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MUSHROOM_VARIETIES.map((v, idx) => {
              const Icon = VARIETY_ICONS[idx % VARIETY_ICONS.length];
              return (
                <div key={v.name} className="bg-slate-50 p-6 rounded-3xl border border-slate-200 card-hover">
                  <div className={`w-12 h-12 rounded-2xl ${v.bgIcon} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={`text-[11px] font-bold uppercase ${v.tagColor}`}>{v.tag}</span>
                  <h3 className="font-heading font-bold text-lg text-slate-900 mt-1 mb-2">{v.name}</h3>
                  <p className="text-xs text-slate-600 mb-4">{v.desc}</p>
                  <div className="text-[11px] text-slate-500 space-y-1 bg-white p-3 rounded-xl border border-slate-100">
                    <div><strong>Capex:</strong> {v.capex}</div>
                    <div><strong>Selling Price:</strong> {v.price}</div>
                    <div><strong>Ideal For:</strong> {v.ideal}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section id="courses" className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase font-extrabold text-agri-700 bg-agri-100 px-3 py-1 rounded-full">
              Syllabus & Registration
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 mt-3">
              Choose Your Certified Training Program
            </h2>
            <p className="text-slate-600 text-sm mt-3">
              All courses include live laboratory practicals, course books, mother spawn samples, and lifetime technical support.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TRAINING_COURSES.map((course) => (
              <div
                key={course.id}
                className={`bg-white rounded-3xl p-8 card-hover flex flex-col justify-between relative ${
                  course.featured ? 'border-2 border-emerald-500 shadow-md' : 'border border-slate-200 shadow-sm'
                }`}
              >
                {course.featured && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-[10px] font-extrabold uppercase px-4 py-1 rounded-full shadow-sm whitespace-nowrap">
                    Recommended for Commercial Setup
                  </span>
                )}
                <div>
                  <span className={`text-xs font-bold uppercase px-2.5 py-1 rounded-md ${course.badgeColor}`}>
                    {course.badge}
                  </span>
                  <h3 className="font-heading font-bold text-2xl text-slate-900 mt-3 mb-2">{course.title}</h3>
                  <p className="text-xs text-slate-600 mb-6 leading-relaxed">{course.description}</p>
                  <div className="space-y-2.5 text-xs text-slate-700 mb-6">
                    {course.highlights.map((item) => (
                      <div key={item} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pt-6 border-t border-slate-100">
                  <div className="flex items-baseline justify-between mb-4">
                    <div>
                      <span className="text-2xl font-extrabold text-slate-900">{course.price}</span>
                      <span className="text-xs text-slate-400 line-through ml-1.5">{course.originalPrice}</span>
                    </div>
                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded ${course.tagColor}`}>
                      {course.tag}
                    </span>
                  </div>
                  <button
                    onClick={() => handleBookCourse(course)}
                    className={`w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition ${course.buttonStyle}`}
                  >
                    Book Seat Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Buyback & Batch Calendar */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase font-extrabold text-agri-700 bg-emerald-100 px-3 py-1 rounded-full">
                Guaranteed Market Access
              </span>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
                Our 100% Post-Training Buyback & Market Assistance
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                The biggest fear of every new mushroom farmer is: <em>"Where will I sell my harvest?"</em> At Vyom Agri Ventures, we solve this from Day 1 through our structured buyback and distribution network:
              </p>
              <div className="space-y-4">
                {[
                  {
                    Icon: Handshake,
                    bg: 'bg-emerald-100 text-emerald-800',
                    title: 'Direct Buyback Agreements for Dry Mushrooms',
                    desc: 'Pre-agreed floor prices for high-grade sun-dried or machine-dehydrated Oyster and Cordyceps mushrooms.',
                  },
                  {
                    Icon: Truck,
                    bg: 'bg-blue-100 text-blue-800',
                    title: 'Hotel, Restaurant & Mandi Linkages',
                    desc: 'Direct connections with vegetable supply aggregators in tier-1/tier-2 cities for your daily fresh Button yield.',
                  },
                  {
                    Icon: Tag,
                    bg: 'bg-amber-100 text-amber-800',
                    title: 'Branding & Packaging Support',
                    desc: 'Access our branded punnets, breathable packaging films, and barcode tags for premium retail grocery shelves.',
                  },
                ].map(({ Icon, bg, title, desc }) => (
                  <div key={title} className="flex items-start gap-3">
                    <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">{title}</h4>
                      <p className="text-xs text-slate-600">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-slate-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl space-y-6">
              <h3 className="font-heading font-bold text-2xl text-white">Upcoming Batch Calendar</h3>
              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-sm text-emerald-300">Weekend Practical Batch</div>
                    <div className="text-xs text-slate-400">Starting This Saturday • 10:00 AM - 5:00 PM</div>
                  </div>
                  <span className="text-xs font-bold bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full whitespace-nowrap">
                    Only 6 Seats Left
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-sm text-blue-300">Commercial Button 7-Day Batch</div>
                    <div className="text-xs text-slate-400">Starting 1st of Next Month • Full Day Intensive</div>
                  </div>
                  <span className="text-xs font-bold bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full whitespace-nowrap">
                    Admissions Open
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-sm text-purple-300">Cordyceps Biotechnology Workshop</div>
                    <div className="text-xs text-slate-400">Mid-Month Special • Lab Cleanroom Protocol</div>
                  </div>
                  <span className="text-xs font-bold bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full whitespace-nowrap">
                    10 Seats Max
                  </span>
                </div>
              </div>

              <button
                onClick={() => openWhatsApp('Reserve Batch Seat')}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-agri-600 hover:from-emerald-400 hover:to-agri-500 text-slate-950 font-extrabold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> Reserve Seat via WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
