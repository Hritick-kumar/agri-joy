import React from 'react';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ActionModal() {
  const { modalContent, setModalContent } = useApp();

  if (!modalContent) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setModalContent(null)}
    >
      <div
        className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setModalContent(null)}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>

        {modalContent.tag && (
          <span className="text-xs uppercase font-extrabold tracking-wider text-emerald-700">
            {modalContent.tag}
          </span>
        )}
        {modalContent.title && (
          <h3 className="font-heading font-bold text-2xl text-slate-900 mt-1 mb-3 pr-6">
            {modalContent.title}
          </h3>
        )}
        <div>{modalContent.body}</div>
      </div>
    </div>
  );
}
