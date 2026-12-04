import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Calculator,
  Sprout,
  Send,
  Tractor,
  Recycle,
  ArrowRight,
  BadgeCheck,
  Leaf,
  Award,
  FileCheck2,
  Truck,
  Star,
  CheckCircle,
  Plus,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS, TESTIMONIALS } from '../data/siteData';
import ProductIcon from '../components/ProductIcon';

export default function Home() {
  const { addToQuoteCart, setModalContent, openWhatsApp } = useApp();
  const [service, setService] = useState('Mushroom Cultivation Training');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    const submittedName = name;
    const submittedPhone = phone;
    const submittedService = service;
    setName('');
    setPhone('');
    setCity('');

    setModalContent({
      title: `Thank you, ${submittedName}!`,
      body: (
        <div className="text-center py-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8" />
          </div>
          <p className="text-xs text-slate-600 mb-6">
            Your callback request for <strong>{submittedService}</strong> has been received. Our senior agronomist will connect with you at +91 {submittedPhone} within 15 minutes.
          </p>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => {
                openWhatsApp(`Consultation Request: ${submittedService}`);
                setModalContent(null);
              }}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase"
            >
              Continue on WhatsApp
            </button>
            <button
              onClick={() => setModalContent(null)}
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs uppercase"
            >
              Done
            </button>
          </div>
        </div>
      ),
    });
  };

  const featuredProducts = PRODUCTS.slice(0, 3);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-12 pb-24 gradient-agri text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs sm:text-sm font-semibold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Empowering Commercial Farming & Sustainable Agri-Tech
              </div>

              <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.15]">
                Next-Gen Commercial{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-green-300 to-amber-200">
                  Mushroom Farming
                </span>{' '}
                & Agri Solutions
              </h1>

              <p className="text-slate-300 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
                Vyom Agri Ventures empowers modern farmers and agripreneurs with{' '}
                <strong>certified hands-on mushroom training</strong>, lab-tested pure spawn,{' '}
                <strong>100% organic khad & bio-pesticides</strong>, and turnkey climate-controlled farm setups with{' '}
                <strong>NABARD/NHB subsidy consultancy</strong>.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  to="/mushroom-training"
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-agri-600 hover:from-emerald-400 hover:to-agri-500 text-slate-950 font-extrabold shadow-lg shadow-emerald-500/25 transition transform hover:-translate-y-0.5 flex items-center gap-2"
                >
                  <span>Explore Training Batches</span>
                  <ArrowUpRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/calculator"
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold backdrop-blur transition flex items-center gap-2"
                >
                  <Calculator className="w-5 h-5 text-emerald-300" />
                  <span>Calculate Your Farm ROI</span>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-emerald-800/60 max-w-lg">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold font-heading text-emerald-300">5,000+</div>
                  <div className="text-xs text-slate-300 mt-1">Trained Agripreneurs</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold font-heading text-emerald-300">99.4%</div>
                  <div className="text-xs text-slate-300 mt-1">Spawn Purity Rate</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold font-heading text-amber-300">Up to 40%</div>
                  <div className="text-xs text-slate-300 mt-1">Govt. Subsidy Support</div>
                </div>
              </div>
            </div>

            {/* Quick Lead Form */}
            <div className="lg:col-span-5">
              <div className="glass-dark rounded-3xl p-6 sm:p-8 shadow-2xl relative border border-emerald-500/30">
                <div className="flex items-center justify-between pb-5 border-b border-emerald-800/60">
                  <div>
                    <span className="text-xs uppercase font-extrabold tracking-wider text-amber-300">
                      Instant Access
                    </span>
                    <h3 className="font-heading text-xl font-bold text-white">Book Free Agri Consultation</h3>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center">
                    <Sprout className="w-5 h-5" />
                  </div>
                </div>

                <form onSubmit={handleHeroSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      What is your primary interest?
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full bg-agri-950/80 border border-emerald-600/50 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-400 transition"
                    >
                      <option value="Mushroom Cultivation Training">🍄 Commercial Mushroom Training</option>
                      <option value="Turnkey Mushroom Farm Setup">🏗️ Turnkey Mushroom Farm Setup</option>
                      <option value="Wholesale Organic Khad & Vermicompost">🌱 Organic Khad / Vermicompost Supply</option>
                      <option value="Bio-Pesticides & Crop Protection">🧪 Bio-Pesticides & Bio-Fertilizers</option>
                      <option value="NABARD Subsidy & DPR Consultation">📑 NABARD Subsidy & DPR Project Report</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rajesh Kumar"
                      className="w-full bg-agri-950/80 border border-emerald-600/50 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400 transition"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Mobile / WhatsApp Number
                    </label>
                    <div className="flex">
                      <span className="inline-flex items-center px-3.5 bg-agri-900 border border-r-0 border-emerald-600/50 rounded-l-xl text-emerald-300 text-sm font-semibold">
                        +91
                      </span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="98765 43210"
                        pattern="[0-9]{10}"
                        className="w-full bg-agri-950/80 border border-emerald-600/50 rounded-r-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400 transition"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">State / City</label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Pune, Maharashtra"
                      className="w-full bg-agri-950/80 border border-emerald-600/50 rounded-xl px-4 py-3 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-400 transition"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-400 to-green-500 hover:from-emerald-300 hover:to-green-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-500/30 transition duration-200 flex items-center justify-center gap-2"
                  >
                    <span>Get Expert Callback in 15 Mins</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="bg-white border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6 text-slate-600 text-xs sm:text-sm font-medium">
            <span className="text-slate-400 uppercase tracking-widest text-xs font-bold w-full md:w-auto text-center md:text-left">
              Standards & Quality Commitments:
            </span>
            <div className="flex items-center gap-2">
              <BadgeCheck className="w-5 h-5 text-agri-600" />
              <span>Govt. OPC Registered Entity</span>
            </div>
            <div className="flex items-center gap-2">
              <Leaf className="w-5 h-5 text-agri-600" />
              <span>100% Organic Soil Enrichment</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-agri-600" />
              <span>Certified Lab Strain Spawn</span>
            </div>
            <div className="flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-agri-600" />
              <span>NABARD / NHB DPR Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-agri-600" />
              <span>Pan-India Logistics & Supply</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4 CORE VERTICALS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block text-xs uppercase font-extrabold tracking-widest text-agri-700 bg-agri-100 px-3 py-1 rounded-full mb-3">
              Our Business Verticals
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Comprehensive Agricultural Capabilities
            </h2>
            <p className="text-slate-600 mt-3 text-base">
              Explore our specialized dedicated divisions tailored for modern agripreneurs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-slate-50 rounded-3xl p-7 border border-slate-200 shadow-sm card-hover flex flex-col justify-between group">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mb-6 group-hover:bg-agri-600 group-hover:text-white transition">
                  <Sprout className="w-7 h-7" />
                </div>
                <span className="text-xs font-bold uppercase text-emerald-700">Flagship Division</span>
                <h3 className="font-heading font-bold text-xl text-slate-900 mt-1 mb-3">
                  Mushroom Production & Training
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed mb-4">
                  Commercial cultivation of Button, Oyster, Milky, and Medicinal Cordyceps with practical hands-on labs and buyback support.
                </p>
              </div>
              <Link
                to="/mushroom-training"
                className="inline-flex items-center gap-2 text-xs font-bold text-agri-700 hover:text-agri-900 pt-4 border-t border-slate-200"
              >
                Explore Mushroom Academy <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-slate-50 rounded-3xl p-7 border border-slate-200 shadow-sm card-hover flex flex-col justify-between group">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-6 group-hover:bg-amber-600 group-hover:text-white transition">
                  <Tractor className="w-7 h-7" />
                </div>
                <span className="text-xs font-bold uppercase text-amber-700">Turnkey Infrastructure</span>
                <h3 className="font-heading font-bold text-xl text-slate-900 mt-1 mb-3">
                  Agriculture & Farming Services
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed mb-4">
                  PUF climate sheds, polyhouse construction, automated micro-irrigation, and precision crop health advisory.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-xs font-bold text-amber-800 hover:text-amber-900 pt-4 border-t border-slate-200"
              >
                View Agri Services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-slate-50 rounded-3xl p-7 border border-slate-200 shadow-sm card-hover flex flex-col justify-between group">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-green-100 text-green-800 flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition">
                  <Recycle className="w-7 h-7" />
                </div>
                <span className="text-xs font-bold uppercase text-green-700">Bio-Inputs</span>
                <h3 className="font-heading font-bold text-xl text-slate-900 mt-1 mb-3">
                  Pesticides & Organic Khad
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed mb-4">
                  Enriched Vermicompost (50kg), Neem-Shield 10,000 PPM, Trichoderma, and pure lab-tested mushroom spawn.
                </p>
              </div>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-xs font-bold text-agri-700 hover:text-agri-900 pt-4 border-t border-slate-200"
              >
                Browse Product Catalog <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-slate-50 rounded-3xl p-7 border border-slate-200 shadow-sm card-hover flex flex-col justify-between group">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition">
                  <Calculator className="w-7 h-7" />
                </div>
                <span className="text-xs font-bold uppercase text-blue-700">Economics & Subsidies</span>
                <h3 className="font-heading font-bold text-xl text-slate-900 mt-1 mb-3">
                  Feasibility & Subsidy DPR
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed mb-4">
                  Bankable DPR project reports and 35%–50% subsidy consultation under National Horticulture Board (NHB) and NABARD.
                </p>
              </div>
              <Link
                to="/calculator"
                className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 hover:text-blue-900 pt-4 border-t border-slate-200"
              >
                Launch ROI Calculator <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10">
            <div>
              <span className="text-xs uppercase font-extrabold text-agri-700 bg-emerald-100 px-3 py-1 rounded-full">
                Top Bio-Inputs
              </span>
              <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900 mt-2">
                Organic Khad & Spawn Essentials
              </h2>
            </div>
            <Link
              to="/products"
              className="mt-4 sm:mt-0 text-xs font-bold text-agri-700 hover:text-agri-900 flex items-center gap-1.5"
            >
              View Complete Catalog (6+ Products) <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm card-hover flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`h-36 bg-gradient-to-tr ${product.gradient} rounded-2xl flex items-center justify-center text-white mb-4`}
                  >
                    <ProductIcon name={product.iconName} className={`w-10 h-10 ${product.iconColor}`} />
                  </div>
                  <span className="text-[10px] font-bold uppercase text-emerald-700">
                    {product.categoryLabel}
                  </span>
                  <h4 className="font-heading font-bold text-base text-slate-900 mt-0.5">{product.name}</h4>
                  <p className="text-xs text-slate-500 mt-1 mb-4">{product.specs[0]}</p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <span className="text-base font-extrabold text-slate-900">₹ {product.price}</span>
                  <button
                    onClick={() => addToQuoteCart(product)}
                    className="px-3 py-1.5 rounded-lg bg-agri-700 hover:bg-agri-800 text-white font-bold text-xs flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add to Quote
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-xs uppercase font-extrabold tracking-widest text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full mb-3">
              Proven Field Results
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
              Real Farmers, Real Profitability
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="bg-slate-50 rounded-3xl p-7 border border-slate-200 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed mb-6">
                    "{t.quote}"
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                  <div
                    className={`w-11 h-11 rounded-full ${t.avatarBg} text-white font-bold flex items-center justify-center text-sm`}
                  >
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-slate-900">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.meta}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
