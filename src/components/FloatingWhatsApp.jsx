import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function FloatingWhatsApp() {
  const { openWhatsApp } = useApp();
  const [showTip, setShowTip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {showTip && (
        <div className="hidden sm:flex items-center gap-2 mb-3 bg-white text-slate-800 px-3.5 py-2.5 rounded-2xl shadow-xl border border-slate-200 text-xs">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>
            Have questions? <strong>Chat on WhatsApp</strong>
          </span>
          <button
            onClick={() => setShowTip(false)}
            className="text-slate-400 hover:text-slate-600 ml-1 font-bold"
          >
            ✕
          </button>
        </div>
      )}

      <button
        onClick={() => openWhatsApp('Floating WhatsApp Widget')}
        className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition duration-300 relative"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse" />
      </button>
    </div>
  );
}
