import React, { useState, useMemo } from 'react';
import { Search, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PRODUCTS } from '../data/siteData';
import ProductIcon from '../components/ProductIcon';

const CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'khad', label: 'Organic Khad' },
  { id: 'pesticide', label: 'Bio-Pesticides' },
  { id: 'spawn', label: 'Mushroom Spawn' },
  { id: 'kits', label: 'Kits & Substrate' },
];

export default function Products() {
  const { addToQuoteCart, setIsCartOpen, openWhatsApp } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCat = selectedCategory === 'all' || p.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div>
      {/* Header Banner */}
      <section className="gradient-agri text-white py-16 relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold uppercase tracking-wider mb-3">
            Bio-Inputs & Agricultural Supplies
          </span>
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl leading-tight">
            Certified Organic Khad, Bio-Pesticides & Pure Spawn
          </h1>
          <p className="text-slate-300 mt-3 text-base sm:text-lg">
            Manufactured to the highest agricultural standards. Enhance soil organic carbon, replace chemical toxicity, and boost crop yields sustainably.
          </p>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="bg-white border-b border-slate-200 py-5 sticky top-20 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                    selectedCategory === cat.id
                      ? 'bg-agri-700 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-emerald-50'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="w-full md:w-72 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search organic khad, spawn..."
                className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-200">
              <p className="text-slate-600 text-sm font-semibold">No products match "{searchQuery}".</p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="mt-3 px-4 py-2 rounded-xl bg-agri-700 text-white text-xs font-bold"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm card-hover flex flex-col justify-between"
                >
                  <div>
                    <div
                      className={`h-44 bg-gradient-to-tr ${product.gradient} rounded-2xl flex items-center justify-center text-white mb-5 relative`}
                    >
                      <span className="absolute top-3 left-3 bg-white/20 backdrop-blur text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                        {product.badge}
                      </span>
                      <div className="text-center">
                        <ProductIcon
                          name={product.iconName}
                          className={`w-12 h-12 mx-auto ${product.iconColor} mb-1`}
                        />
                        <div className="font-heading font-extrabold text-lg text-white/95">
                          {product.shortTitle}
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-bold uppercase text-emerald-700">
                      {product.categoryLabel}
                    </span>
                    <h3 className="font-heading font-bold text-lg text-slate-900 mt-0.5 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-600 mb-4 leading-relaxed">{product.description}</p>
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-[11px] text-slate-600 space-y-1 mb-4">
                      {product.specs.map((s) => (
                        <div key={s}>{s}</div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-xl font-extrabold text-slate-900">₹ {product.price}</span>
                      <span className="text-xs text-slate-500"> {product.unit}</span>
                    </div>
                    <button
                      onClick={() => addToQuoteCart(product)}
                      className="px-3.5 py-2 rounded-xl bg-agri-700 hover:bg-agri-800 text-white font-bold text-xs flex items-center gap-1.5 transition"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add to Quote
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Wholesale Banner */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl">
            <div className="grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Institutional & Dealer Supply
                </span>
                <h3 className="font-heading font-bold text-2xl sm:text-3xl text-white">
                  Need Truckload Quantities or Dealership Rights?
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  We supply certified organic vermicompost in 50kg bags and bulk loose trucks, 10,000 PPM cold-pressed neem oils, and commercial master spawn across Maharashtra, Gujarat, MP, Karnataka, and Telangana with GST input credit.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <button
                  onClick={() => setIsCartOpen(true)}
                  className="w-full py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs uppercase tracking-wider transition"
                >
                  Review Quotation Basket
                </button>
                <button
                  onClick={() => openWhatsApp('Wholesale Dealership Inquiry')}
                  className="w-full py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider transition border border-slate-700"
                >
                  Chat with Commercial Sales
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
