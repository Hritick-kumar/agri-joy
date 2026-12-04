import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, X, ArrowRight, Plus, Minus, Trash2, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { COMPANY_INFO } from '../data/siteData';

export default function QuoteDrawer() {
  const {
    quoteCart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromQuoteCart,
    clearQuoteCart,
    setModalContent,
  } = useApp();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');

  if (!isCartOpen) return null;

  const handleDispatch = (e) => {
    e.preventDefault();
    const summary = quoteCart.map((i) => `${i.name} (Qty: ${i.quantity})`).join(', ');
    const msg = encodeURIComponent(
      `Hello Vyom Agri Ventures, I request a quotation for: ${summary}. Deliver to: ${location}. Name: ${name}, Phone: ${phone}.`
    );
    clearQuoteCart();
    setIsCartOpen(false);
    setName('');
    setPhone('');
    setLocation('');

    setModalContent({
      title: 'Quote Request Logged!',
      body: (
        <div className="text-center py-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8" />
          </div>
          <p className="text-xs text-slate-600 mb-6">
            Thank you, <strong>{name}</strong>. Our logistics manager has received your item list and will dispatch a proforma invoice to +91 {phone}.
          </p>
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${msg}`}
            target="_blank"
            rel="noreferrer"
            onClick={() => setModalContent(null)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase"
          >
            Open in WhatsApp to Confirm Now
          </a>
        </div>
      ),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setIsCartOpen(false)}
    >
      <div
        className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setIsCartOpen(false)}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>

        {quoteCart.length === 0 ? (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-8 h-8" />
            </div>
            <h3 className="font-heading font-bold text-xl text-slate-900 mb-2">
              Your Quotation Basket is Empty
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Browse our Organic Khad, Bio-Pesticides, and Mushroom Spawn catalog to add items for wholesale quote generation.
            </p>
            <Link
              to="/products"
              onClick={() => setIsCartOpen(false)}
              className="inline-block px-5 py-2.5 rounded-xl bg-agri-700 hover:bg-agri-800 text-white font-bold text-xs uppercase tracking-wider"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 pr-8">
              <h3 className="font-heading font-bold text-xl text-slate-900">Quotation Basket</h3>
              <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full">
                {quoteCart.length} Products
              </span>
            </div>

            <div className="max-h-56 overflow-y-auto my-3 divide-y divide-slate-100">
              {quoteCart.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-3 text-xs gap-2">
                  <div className="min-w-0">
                    <div className="font-bold text-slate-800 truncate">{item.name}</div>
                    <div className="text-slate-400">
                      {item.priceLabel} • {item.categoryLabel}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => updateCartQuantity(item.id, -1)}
                      className="w-6 h-6 rounded-md bg-slate-100 hover:bg-slate-200 flex items-center justify-center"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="font-bold w-5 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateCartQuantity(item.id, 1)}
                      className="w-6 h-6 rounded-md bg-slate-100 hover:bg-slate-200 flex items-center justify-center"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <button
                      onClick={() => removeFromQuoteCart(item.id)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-slate-50 p-3 rounded-2xl mb-4 text-xs text-slate-600">
              ⚡ Bulk mandi discounts, GST invoices, and Pan-India direct transport delivery available.
            </div>

            <form onSubmit={handleDispatch} className="space-y-3">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs"
                placeholder="Your Full Name"
                required
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                pattern="[0-9]{10}"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs"
                placeholder="10-digit WhatsApp / Mobile Number"
                required
              />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs"
                placeholder="Delivery District & State (e.g. Pune, MH)"
                required
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Submit & Request Quote on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
