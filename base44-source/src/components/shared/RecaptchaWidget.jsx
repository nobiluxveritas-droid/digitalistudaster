import React, { useState, useEffect, useRef } from 'react';
import { base44 } from '@/api/base44Client';

let siteKeyCache = null;
let scriptPromise = null;

function ensureScript() {
  if (window.grecaptcha) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://www.google.com/recaptcha/api.js?render=explicit&hl=hu';
    s.async = true;
    s.defer = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Failed to load reCAPTCHA'));
    document.head.appendChild(s);
  });
  return scriptPromise;
}

async function ensureSiteKey() {
  if (siteKeyCache) return siteKeyCache;
  try {
    const res = await base44.functions.invoke('verifyRecaptcha', {});
    siteKeyCache = res.data?.siteKey;
  } catch (e) {
    console.error('Failed to fetch reCAPTCHA site key:', e);
  }
  return siteKeyCache;
}

let idCounter = 0;

export default function RecaptchaWidget({ onVerify, onExpire, theme = 'light', className = '' }) {
  const ref = useRef(null);
  const widgetId = useRef(null);
  const [error, setError] = useState('');
  const cbName = useRef(`_rcCb_${++idCounter}`);
  const expName = useRef(`_rcExp_${++idCounter}`);

  useEffect(() => {
    let mounted = true;

    window[cbName.current] = (token) => { if (mounted) onVerify(token); };
    window[expName.current] = () => { if (mounted && onExpire) onExpire(); };

    (async () => {
      try {
        const [siteKey] = await Promise.all([ensureSiteKey(), ensureScript()]);
        if (!mounted || !siteKey || !window.grecaptcha || !ref.current) return;

        const tryRender = () => {
          if (!mounted || !ref.current || widgetId.current !== null) return;
          try {
            widgetId.current = window.grecaptcha.render(ref.current, {
              sitekey: siteKey,
              theme,
              callback: cbName.current,
              'expired-callback': expName.current,
            });
          } catch (e) {
            console.error('reCAPTCHA render error:', e);
          }
        };

        if (typeof window.grecaptcha.render === 'function') {
          tryRender();
        } else {
          window.grecaptcha.ready(tryRender);
        }
      } catch (e) {
        if (mounted) setError('A reCAPTCHA betöltése sikertelen.');
      }
    })();

    return () => {
      mounted = false;
      if (widgetId.current !== null && window.grecaptcha?.reset) {
        try { window.grecaptcha.reset(widgetId.current); } catch {}
      }
      delete window[cbName.current];
      delete window[expName.current];
    };
  }, []);

  return (
    <div className={className}>
      <div ref={ref} />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}