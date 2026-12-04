import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  PhoneCall,
  Mail,
  ShieldCheck,
  Calculator,
  ShoppingCart,
  MessageCircle,
  ArrowRight,
  Menu,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COMPANY_INFO } from '../data/siteData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalCartItems, setIsCartOpen, openWhatsApp } = useApp();

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/mushroom-training', label: 'Mushroom Training', badge: 'Hot' },
    { to: '/products', label: 'Organic Khad & Products' },
    { to: '/services', label: 'Agri Services & DPR' },
    { to: '/calculator', label: 'ROI Calculator', icon: Calculator },
    { to: '/blog', label: 'Knowledge Hub' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-agri-950 via-agri-900 to-agri-950 text-emerald-200 text-xs py-2 px-4 border-b border-agri-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 animate-pulse">
              📢 NEW BATCH OPEN
            </span>
            <span>
              Weekend Commercial Mushroom Training starting this Saturday! Subsidies up to 40% under NHB/NABARD.
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
              className="hover:text-white transition flex items-center gap-1 font-medium"
            >
              <PhoneCall className="w-3.5 h-3.5" /> {COMPANY_INFO.phone}
            </a>
            <span className="hidden md:inline text-agri-700">|</span>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="hover:text-white transition hidden md:flex items-center gap-1"
            >
              <Mail className="w-3.5 h-3.5" /> {COMPANY_INFO.email}
            </a>
            <span className="hidden md:inline text-agri-700">|</span>
            <span className="text-amber-300 font-medium flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> Govt. MSME & OPC Registered
            </span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 glass-panel shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-agri-700 to-agri-900 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform duration-300 border border-agri-400/30">
                <svg
                  className="w-6 h-6 text-emerald-300"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M7 20h10" />
                  <path d="M10 20c5.5-2.5.8-6.4 3-10" />
                  <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
                  <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
                </svg>
              </div>
              <div>
                <div className="font-heading font-extrabold text-xl tracking-tight text-agri-950 flex items-center gap-1">
                  VYOM <span className="text-agri-600">AGRI</span>
                </div>
                <p className="text-[9px] tracking-wider uppercase font-semibold text-slate-500">
                  Ventures (OPC) Pvt Ltd
                </p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden xl:flex items-center gap-6 text-[13px] font-semibold text-slate-700">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `transition flex items-center gap-1 py-1 ${
                        isActive
                          ? 'text-agri-700 border-b-2 border-agri-600 font-bold'
                          : 'hover:text-agri-600'
                      }`
                    }
                  >
                    {Icon && <Icon className="w-4 h-4 text-agri-700" />}
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </NavLink>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2.5 rounded-xl bg-emerald-50 text-agri-800 hover:bg-emerald-100 border border-emerald-200 transition flex items-center gap-2 text-xs font-bold"
                title="View Quotation Basket"
              >
                <ShoppingCart className="w-4 h-4 text-emerald-600" />
                <span className="hidden sm:inline">Quote Basket</span>
                {totalCartItems > 0 && (
                  <span className="w-5 h-5 bg-agri-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {totalCartItems}
                  </span>
                )}
              </button>

              <button
                onClick={() => openWhatsApp('Header Inquiry')}
                className="hidden md:flex px-3 py-2.5 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 transition text-xs font-bold items-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp</span>
              </button>

              <Link
                to="/contact"
                className="hidden sm:flex px-4 py-2.5 rounded-xl bg-agri-700 hover:bg-agri-800 text-white transition text-xs font-bold shadow-md shadow-agri-900/20 items-center gap-1.5"
              >
                <span>Consult Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <button
                className="xl:hidden p-2 text-slate-700 hover:text-agri-700"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Toggle navigation menu"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-slate-200 px-6 py-5 space-y-2.5 shadow-xl">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block py-2 text-sm ${
                    isActive ? 'text-agri-700 font-bold' : 'text-slate-800 font-semibold'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileOpen(false);
                  openWhatsApp('Mobile Menu');
                }}
                className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
