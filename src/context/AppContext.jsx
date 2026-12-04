import React, { createContext, useContext, useState, useEffect } from 'react';
import { COMPANY_INFO } from '../data/siteData';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [quoteCart, setQuoteCart] = useState(() => {
    try {
      const saved = localStorage.getItem('vyom_quote_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [modalContent, setModalContent] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem('vyom_quote_cart', JSON.stringify(quoteCart));
  }, [quoteCart]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  const addToQuoteCart = (product) => {
    setQuoteCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    showToast(`Added "${product.name}" to your Quotation Basket!`);
  };

  const updateCartQuantity = (id, delta) => {
    setQuoteCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromQuoteCart = (id) => {
    setQuoteCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearQuoteCart = () => {
    setQuoteCart([]);
  };

  const openWhatsApp = (topic = 'General Inquiry') => {
    const text = encodeURIComponent(
      `Hello Vyom Agri Ventures team, I am reaching out regarding: ${topic}. Please share complete details.`
    );
    window.open(`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${text}`, '_blank');
  };

  const totalCartItems = quoteCart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        quoteCart,
        totalCartItems,
        isCartOpen,
        setIsCartOpen,
        addToQuoteCart,
        updateCartQuantity,
        removeFromQuoteCart,
        clearQuoteCart,
        modalContent,
        setModalContent,
        openWhatsApp,
        showToast,
      }}
    >
      {children}
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl shadow-2xl text-xs sm:text-sm font-bold bg-emerald-700 text-white flex items-center gap-2 border border-white/20 transition-all">
          <span>✅</span>
          <span>{toast}</span>
        </div>
      )}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
