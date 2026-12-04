import React from 'react';
import { Link } from 'react-router-dom';
import { Sprout } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 text-xs py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-slate-800">
          <div className="col-span-2">
            <div className="flex items-center gap-2 text-white font-heading font-extrabold text-lg mb-3">
              <div className="w-8 h-8 rounded-lg bg-agri-600 flex items-center justify-center text-white">
                <Sprout className="w-5 h-5" />
              </div>
              {COMPANY_INFO.name}
            </div>
            <p className="text-xs text-slate-400 max-w-sm mb-4 leading-relaxed">
              {COMPANY_INFO.legalName} is dedicated to transforming agriculture through scientific commercial mushroom cultivation, high-yielding pure spawn, chemical-free organic khad, and bankable agritech consultancy.
            </p>
            <div className="text-[11px] text-slate-500 space-y-1">
              <div>Corporate Identity: Registered OPC Private Limited</div>
              <div>Govt. MSME Udyam Certified | Certified Organic Standards</div>
            </div>
          </div>

          <div>
            <h5 className="text-white font-bold text-xs uppercase tracking-wider mb-3">Mushroom Academy</h5>
            <ul className="space-y-2">
              <li><Link to="/mushroom-training" className="hover:text-emerald-400 transition">3-Day Practical Bootcamp</Link></li>
              <li><Link to="/mushroom-training" className="hover:text-emerald-400 transition">7-Day Commercial Button</Link></li>
              <li><Link to="/mushroom-training" className="hover:text-emerald-400 transition">Cordyceps Lab Setup</Link></li>
              <li><Link to="/calculator" className="hover:text-emerald-400 transition">Mushroom ROI Calculator</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold text-xs uppercase tracking-wider mb-3">Organic Products</h5>
            <ul className="space-y-2">
              <li><Link to="/products" className="hover:text-emerald-400 transition">Enriched Vermicompost</Link></li>
              <li><Link to="/products" className="hover:text-emerald-400 transition">Neem Khad & Oil</Link></li>
              <li><Link to="/products" className="hover:text-emerald-400 transition">Trichoderma Viride</Link></li>
              <li><Link to="/products" className="hover:text-emerald-400 transition">First-Gen Lab Spawn</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-bold text-xs uppercase tracking-wider mb-3">Consultancy</h5>
            <ul className="space-y-2">
              <li><Link to="/services" className="hover:text-emerald-400 transition">Bankable DPR Reports</Link></li>
              <li><Link to="/services" className="hover:text-emerald-400 transition">NABARD 40% Subsidy</Link></li>
              <li><Link to="/services" className="hover:text-emerald-400 transition">Turnkey Shed Setup</Link></li>
              <li><Link to="/contact" className="hover:text-emerald-400 transition">Book Farm Visit</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-slate-500 text-[11px] gap-4">
          <p>© 2026 {COMPANY_INFO.legalName}. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-slate-300 transition">About Company</Link>
            <Link to="/blog" className="hover:text-slate-300 transition">Knowledge Hub</Link>
            <Link to="/contact" className="hover:text-slate-300 transition">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
