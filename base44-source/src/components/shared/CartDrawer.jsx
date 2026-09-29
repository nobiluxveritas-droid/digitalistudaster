import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Trash2 } from 'lucide-react';
import { useCart, removeFromCart } from '../../lib/cart';

export default function CartDrawer({ open, onClose }) {
  const navigate = useNavigate();
  const items = useCart();
  const total = items.reduce((sum, i) => sum + i.price, 0);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-soft-border">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-pulse-orange" />
                <h2 className="font-bold text-graphite text-lg">Kosár</h2>
                {items.length > 0 && (
                  <span className="bg-pulse-orange text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">{items.length}</span>
                )}
              </div>
              <button onClick={onClose} className="p-2 rounded-xl hover:bg-sandstone transition-colors">
                <X className="w-5 h-5 text-graphite" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-16">
                  <ShoppingCart className="w-16 h-16 text-soft-border" />
                  <p className="text-muted-foreground font-medium">A kosár üres</p>
                  <p className="text-sm text-muted-foreground">Adj hozzá tanfolyamokat a tanfolyamok oldalról!</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="bg-sandstone rounded-2xl p-4 flex items-start gap-3">
                    {item.image && (
                      <img src={item.image} alt={item.title} className="w-14 h-14 rounded-xl object-cover shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-graphite text-sm leading-snug mb-1">{item.title}</p>
                      <p className="text-pulse-orange font-black text-base">{item.price.toLocaleString('hu-HU')} Ft</p>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-muted-foreground hover:text-red-500 transition-colors shrink-0">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-soft-border space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground font-medium">Összesen:</span>
                  <span className="text-2xl font-black text-pulse-orange">{total.toLocaleString('hu-HU')} Ft</span>
                </div>
                <button
                  onClick={() => { onClose(); navigate('/checkout'); }}
                  className="w-full py-4 rounded-xl text-white font-black text-base flex items-center justify-center gap-2 transition-all hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, #FF7A1A, #F97316)', boxShadow: '0 6px 24px rgba(249,115,22,0.35)' }}>
                  🔒 Tovább a pénztárhoz →
                </button>
                <button
                  onClick={() => { onClose(); navigate('/konzultacio'); }}
                  className="w-full py-3 rounded-xl font-semibold text-sm border-2 transition-all"
                  style={{ borderColor: '#3B1E54', color: '#3B1E54' }}>
                  💬 Konzultációt kérek
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}