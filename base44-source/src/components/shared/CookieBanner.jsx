import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Cookie, X, Check } from 'lucide-react';

const STORAGE_KEY = 'dtt_cookie_consent';

export function saveConsent(marketing) {
  const value = {
    necessary: true,
    marketing: !!marketing,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  window.dispatchEvent(new Event('dtt_cookie_consent_changed'));
}

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) setVisible(true);
  }, []);

  const accept = () => {
    saveConsent(true);
    setVisible(false);
  };

  const decline = () => {
    saveConsent(false);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          className="fixed bottom-4 left-4 right-4 z-50 max-w-2xl mx-auto"
        >
          <div className="bg-white rounded-2xl shadow-2xl border border-soft-border px-5 py-4 md:px-6 md:py-5">
            <div className="flex items-start gap-4">
              <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #FF7A1A22, #3B1E5422)' }}>
                <Cookie className="w-5 h-5 text-pulse-orange" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-graphite mb-1">Sütiket használunk 🍪</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  A szükséges sütik mindig be vannak kapcsolva. A marketing sütik engedélyezésével segítesz
                  abban, hogy releváns tartalmat és ajánlatokat mutassunk. Részletek a{' '}
                  <Link to="/cookie-tajekoztato" className="text-pulse-orange underline hover:no-underline" onClick={accept}>
                    Sütitájékoztatóban
                  </Link>.
                </p>
              </div>
              <button onClick={decline}
                className="shrink-0 text-muted-foreground hover:text-graphite transition-colors mt-0.5">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-4 justify-end">
              <button onClick={decline}
                className="px-4 py-2 rounded-xl text-xs font-semibold border border-soft-border text-muted-foreground hover:border-graphite hover:text-graphite transition-all">
                Csak szükségesek
              </button>
              <button onClick={accept}
                className="flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold text-white transition-all hover:scale-[1.03]"
                style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 4px 14px rgba(255,122,26,0.35)' }}>
                <Check className="w-3.5 h-3.5" /> Összes elfogadása
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}