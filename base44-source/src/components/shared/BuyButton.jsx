import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';

export default function BuyButton({ courseName, price, className = '', style, children }) {
  const [loading, setLoading] = useState(false);

  const handleBuy = async () => {
    // Block checkout from iframe (preview)
    if (window.self !== window.top) {
      alert('A fizetés csak a publikált alkalmazásban érhető el, nem az előnézetben.');
      return;
    }

    setLoading(true);
    try {
      const successUrl = `${window.location.origin}/checkout?success=1&course=${encodeURIComponent(courseName)}`;
      const cancelUrl = window.location.href;

      const res = await base44.functions.invoke('createCheckout', {
        courseName,
        price,
        successUrl,
        cancelUrl,
      });

      if (res.data?.url) {
        window.location.href = res.data.url;
      } else {
        alert('Hiba történt a fizetés indításakor. Kérjük próbáld újra.');
      }
    } catch (err) {
      console.error(err);
      alert('Hiba történt a fizetés indításakor. Kérjük próbáld újra.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleBuy}
      disabled={loading}
      className={`${className} disabled:opacity-75 disabled:cursor-wait`}
      style={{ ...style, filter: loading ? 'brightness(0.9)' : undefined }}
    >
      {loading ? 'Betöltés...' : children}
    </button>
  );
}