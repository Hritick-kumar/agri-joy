import React, { useState, useMemo } from 'react';
import { Info, FileSpreadsheet } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SPECIES_CALCULATOR_CONFIG } from '../data/siteData';
import { DprDownloadForm } from '../components/BookingModals';

export default function Calculator() {
  const { setModalContent } = useApp();
  const [species, setSpecies] = useState('oyster');
  const [bags, setBags] = useState(2000);
  const [price, setPrice] = useState(SPECIES_CALCULATOR_CONFIG.oyster.defaultPrice);
  const [subsidyPct, setSubsidyPct] = useState(40);

  const handleSelectSpecies = (key) => {
    setSpecies(key);
    setPrice(SPECIES_CALCULATOR_CONFIG[key].defaultPrice);
  };

  const metrics = useMemo(() => {
    const cfg = SPECIES_CALCULATOR_CONFIG[species];
    const totalHarvestKg = Math.round(bags * cfg.yieldPerBag);
    const grossRevenue = Math.round(totalHarvestKg * price);
    const opexCycle = Math.round(bags * cfg.costPerBag);
    const netCycleProfit = grossRevenue - opexCycle;
    const annualProfit = netCycleProfit * cfg.cyclesPerYear;
    const shedArea = Math.round((bags / 1000) * cfg.areaPer1000);

    const totalCapex = Math.round(bags * cfg.capexPerBag);
    const subsidyAmount = Math.round(totalCapex * (subsidyPct / 100));
    const bankLoan = Math.round(totalCapex * 0.6);
    const netEquity = Math.max(0, totalCapex - subsidyAmount - bankLoan);

    return {
      totalHarvestKg,
      grossRevenue,
      opexCycle,
      netCycleProfit,
      annualProfit,
      cyclesPerYear: cfg.cyclesPerYear,
      shedArea,
      totalCapex,
      subsidyAmount,
      bankLoan,
      netEquity,
    };
  }, [species, bags, price, subsidyPct]);

  const openDprModal = () => {
    setModalContent({
      tag: 'Project DPR Kit',
      title: 'Download Feasibility Report PDF',
      body: <DprDownloadForm docLabel="Feasibility DPR & NHB Subsidy PDF" />,
    });
  };

  return (
    <div>
      {/* Header Banner */}
      <section className="gradient-agri text-white py-16 relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider mb-3">
            Agribusiness Feasibility Modeler
          </span>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl leading-tight">
            Mushroom Cultivation ROI & Subsidy Calculator
          </h1>
          <p className="text-slate-300 mt-3 text-base sm:text-lg">
            Simulate harvest yields, monthly cash flows, operational expenditure, and calculate your net investment after NABARD / NHB capital subsidies.
          </p>
        </div>
      </section>

      {/* Calculator Body */}
      <section className="py-16 bg-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left Controls */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <h3 className="font-heading font-bold text-2xl text-slate-900 pb-3 border-b border-slate-100">
                1. Farm Specifications & Parameters
              </h3>

              {/* Species Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Select Mushroom Species
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {Object.entries(SPECIES_CALCULATOR_CONFIG).map(([key, cfg]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectSpecies(key)}
                      className={`p-3 rounded-2xl border-2 font-bold text-xs text-center transition ${
                        species === key
                          ? 'border-emerald-500 bg-emerald-50 text-agri-950'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-300'
                      }`}
                    >
                      {cfg.emoji} {cfg.label}
                      <br />
                      <span className="text-[10px] text-slate-500 font-normal">{cfg.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Capacity Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Shed Capacity (Number of Bags)
                  </label>
                  <span className="text-sm font-extrabold text-agri-700 bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-200">
                    {bags.toLocaleString('en-IN')} Bags
                  </span>
                </div>
                <input
                  type="range"
                  min={500}
                  max={10000}
                  step={250}
                  value={bags}
                  onChange={(e) => setBags(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-agri-600"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>500 Bags (Terrace/Pilot)</span>
                  <span>5,000 Bags</span>
                  <span>10,000 Bags (Industrial)</span>
                </div>
              </div>

              {/* Selling Price Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Average Selling Price (₹ per kg)
                  </label>
                  <span className="text-sm font-extrabold text-amber-700 bg-amber-50 px-3 py-1 rounded-xl border border-amber-200">
                    ₹{price} / kg
                  </span>
                </div>
                <input
                  type="range"
                  min={80}
                  max={300}
                  step={10}
                  value={price}
                  onChange={(e) => setPrice(Number(e.target.value))}
                  className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
                <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                  <span>₹80 (Bulk Mandi)</span>
                  <span>₹180 (Hotels & Retail)</span>
                  <span>₹300 (Organic Certified Pack)</span>
                </div>
              </div>

              {/* Subsidy Tier */}
              <div className="pt-4 border-t border-slate-100">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  NABARD / NHB Subsidy Eligibility Tier
                </label>
                <select
                  value={subsidyPct}
                  onChange={(e) => setSubsidyPct(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-xs text-slate-800"
                >
                  <option value={40}>General Category (Plain Areas) — 40% Back-ended Capital Subsidy</option>
                  <option value={50}>Hilly / Scheduled / NE Area / SC-ST / Women — 50% Capital Subsidy</option>
                  <option value={0}>Self-Financed (No Government Subsidy)</option>
                </select>
              </div>

              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-start gap-3">
                <Info className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <p>
                  Assumes high-purity First-Gen spawn, 85% humidity maintenance, and proper air exchange protocols taught in Vyom Agri training.
                </p>
              </div>
            </div>

            {/* Right Outputs */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-gradient-to-br from-agri-950 via-agri-900 to-slate-950 text-white p-7 rounded-3xl shadow-xl border border-emerald-500/30 space-y-5">
                <div className="text-center pb-4 border-b border-emerald-800/80">
                  <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-300">
                    Net Estimated Profit Per Cycle
                  </span>
                  <div className="text-4xl font-extrabold font-heading text-emerald-300 mt-1">
                    ₹ {metrics.netCycleProfit.toLocaleString('en-IN')}
                  </div>
                  <div className="text-xs text-amber-300 mt-1">
                    Projected Annual Profit:{' '}
                    <span className="font-bold">₹ {metrics.annualProfit.toLocaleString('en-IN')}</span> (
                    {metrics.cyclesPerYear} cycles/yr)
                  </div>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between py-1 border-b border-emerald-900">
                    <span className="text-slate-300">Harvest Yield Per Cycle:</span>
                    <span className="font-bold text-white">
                      {metrics.totalHarvestKg.toLocaleString('en-IN')} kg
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-emerald-900">
                    <span className="text-slate-300">Gross Sales Revenue:</span>
                    <span className="font-bold text-white">
                      ₹ {metrics.grossRevenue.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-emerald-900">
                    <span className="text-slate-300">Operating Cost Per Cycle:</span>
                    <span className="font-bold text-red-300">
                      ₹ {metrics.opexCycle.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-emerald-900">
                    <span className="text-slate-300">Recommended Shed Area:</span>
                    <span className="font-bold text-emerald-300">
                      {metrics.shedArea.toLocaleString('en-IN')} sq. ft
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-7 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h4 className="font-heading font-bold text-lg text-slate-900">Capex & Subsidy Architecture</h4>
                  <span className="text-xs bg-blue-100 text-blue-800 font-bold px-2.5 py-0.5 rounded-full">
                    {subsidyPct}% Subsidy
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1 text-slate-600">
                    <span>Total Estimated Project Cost:</span>
                    <span className="font-bold text-slate-900">
                      ₹ {metrics.totalCapex.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-lg">
                    <span>Govt. Subsidy Grant Amount:</span>
                    <span className="font-bold">- ₹ {metrics.subsidyAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between py-1 text-slate-600">
                    <span>Bank Term Loan (60%):</span>
                    <span className="font-bold text-slate-900">
                      ₹ {metrics.bankLoan.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 text-slate-800 font-bold border-t border-slate-200 pt-2">
                    <span>Net Promoter Equity Required:</span>
                    <span className="font-extrabold text-agri-700 text-sm">
                      ₹ {metrics.netEquity.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <button
                  onClick={openDprModal}
                  className="w-full mt-2 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 shadow-md"
                >
                  <FileSpreadsheet className="w-4 h-4 text-emerald-400" /> Download Full Feasibility DPR PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
