import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'dtt_cookie_consent';

function readConsent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { marketing: false, timestamp: null, decided: false };
    if (raw === 'accepted') return { marketing: true, timestamp: null, decided: true };
    if (raw === 'declined') return { marketing: false, timestamp: null, decided: true };
    const parsed = JSON.parse(raw);
    return {
      marketing: !!parsed.marketing,
      timestamp: parsed.timestamp || null,
      decided: true,
    };
  } catch (e) {
    return { marketing: false, timestamp: null, decided: false };
  }
}

export function useCookieConsent() {
  const [consent, setConsent] = useState(readConsent);

  useEffect(() => {
    const handler = () => setConsent(readConsent());
    window.addEventListener('dtt_cookie_consent_changed', handler);
    window.addEventListener('storage', handler);
    return () => {
      window.removeEventListener('dtt_cookie_consent_changed', handler);
      window.removeEventListener('storage', handler);
    };
  }, []);

  const grant = useCallback((marketing) => {
    const value = {
      necessary: true,
      marketing: !!marketing,
      timestamp: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    setConsent({ marketing: !!marketing, timestamp: value.timestamp, decided: true });
    window.dispatchEvent(new Event('dtt_cookie_consent_changed'));
  }, []);

  return { ...consent, grant };
}