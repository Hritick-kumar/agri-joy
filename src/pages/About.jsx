import React from 'react';
import { Target, Eye } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export default function About() {
  return (
    <div>
      {/* Hero Header */}
      <section className="gradient-agri text-white py-20 relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider mb-4">
            Our Vision & Mission
          </span>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl leading-tight">
            Engineering Scientific Agriculture for Indian Farmers & Agripreneurs
          </h1>
          <p className="text-slate-300 mt-4 text-base sm:text-lg leading-relaxed">
            {COMPANY_INFO.legalName} was founded to bridge the gap between advanced agricultural biotechnology and grassroots farming profitability.
          </p>
        </div>
      </section>

      {/* Company Background */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase font-extrabold text-agri-700 bg-emerald-100 px-3 py-1 rounded-full">
                Corporate Identity
              </span>
              <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
                Rooted in Science, Driven by Farmer Prosperity
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                Registered under the Ministry of Corporate Affairs, <strong>{COMPANY_INFO.legalName}</strong> operates as a specialized agricultural biotechnology and consultancy firm. We tackle the two most urgent challenges in Indian agriculture: <strong>declining soil microbiome health</strong> and the <strong>need for high-margin, climate-resilient alternative cash crops</strong>.
              </p>
              <p className="text-slate-600 text-sm leading-relaxed">
                Through our dedicated Mycology Research Labs, state-of-the-art spawn production units, and certified vermicomposting facilities, we empower smallholders, rural youth, and urban entrepreneurs to build sustainable commercial ventures.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-2xl font-extrabold text-agri-700 font-heading">5,000+</div>
                  <div className="text-xs text-slate-500 mt-1">Farmers & Students Trained</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-2xl font-extrabold text-agri-700 font-heading">150+</div>
                  <div className="text-xs text-slate-500 mt-1">Commercial Sheds Engineered</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="bg-gradient-to-br from-emerald-900 to-agri-950 p-8 rounded-3xl text-white shadow-xl">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center mb-4">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-xl mb-2 text-white">Our Mission</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  To decentralize high-yield commercial mushroom cultivation, eliminate toxic chemical dependencies through 100% organic bio-inputs, and unlock government subsidies for rural entrepreneurs through rigorous financial project engineering.
                </p>
              </div>

              <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-8 rounded-3xl text-white shadow-xl">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center mb-4">
                  <Eye className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-xl mb-2 text-white">Our Vision</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  To become India’s most trusted agriculture brand for pure lab mushroom spawn, certified organic compost, and end-to-end turnkey farm consulting, creating 25,000 financially independent agripreneurs by 2030.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Pillars */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase font-extrabold text-agri-700 bg-agri-100 px-3 py-1 rounded-full">
              Why Vyom Agri Ventures
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 mt-3">
              The 4 Pillars of Our Agricultural Excellence
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: '01',
                color: 'bg-emerald-100 text-emerald-800',
                title: 'Class-100 Mycology Lab',
                desc: 'Pure master culture preservation, HEPA laminar flow cleanrooms, and autoclave sterilization guaranteeing >99% contamination-free mushroom spawn.',
              },
              {
                num: '02',
                color: 'bg-green-100 text-green-800',
                title: 'Organic Bio-Input Purity',
                desc: 'Strictly residue-free vermicompost with >18% organic carbon, cold-pressed neem formulations, and beneficial microbes (Trichoderma, Rhizobium).',
              },
              {
                num: '03',
                color: 'bg-amber-100 text-amber-800',
                title: 'Practical Field Training',
                desc: 'No dry theory. Every student gets hands-on experience in composting, inoculation, humidity controls, disease scouting, and market buyback linkage.',
              },
              {
                num: '04',
                color: 'bg-blue-100 text-blue-800',
                title: 'Financial & Subsidy DPR',
                desc: 'In-house agronomists and chartered financial advisors creating bankable DPRs that unlock 35% to 50% capital subsidies under NABARD and NHB schemes.',
              },
            ].map((p) => (
              <div key={p.num} className="bg-white p-7 rounded-3xl border border-slate-200 shadow-sm card-hover">
                <div className={`w-12 h-12 rounded-2xl ${p.color} flex items-center justify-center mb-5 font-bold text-lg`}>
                  {p.num}
                </div>
                <h3 className="font-heading font-bold text-lg text-slate-900 mb-2">{p.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Registrations */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl">
            <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">Entity Structure</div>
                <div className="text-lg font-bold text-white">OPC Private Limited</div>
                <p className="text-xs text-slate-400 mt-1">Incorporated under Indian Companies Act (Govt. of India)</p>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">Accreditations</div>
                <div className="text-lg font-bold text-white">MSME Udyam & Organic Standards</div>
                <p className="text-xs text-slate-400 mt-1">Compliant with National Horticulture Board (NHB) and NABARD DPR protocols</p>
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">Operational Reach</div>
                <div className="text-lg font-bold text-white">Pan-India Supply & Training</div>
                <p className="text-xs text-slate-400 mt-1">Direct cold-chain spawn logistics and doorstep delivery for organic inputs</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
