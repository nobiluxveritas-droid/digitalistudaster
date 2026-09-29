/**
 * UTM és forráskövetési segédprogram.
 * Első látogatáskor rögzíti az UTM paramétereket, fbclid, fbp, fbc értékeket,
 * az érkezési URL-t és a referrert.
 * localStorage-ban tárolja, így oldalon belüli navigáció során nem veszik el.
 */

const STORAGE_KEY = 'dtt_tracking_data';

function generateFbp() {
  const fbCookie = document.cookie.match(/_fbp=([^;]+)/);
  if (fbCookie) return fbCookie[1];
  const newFbp = `fb.1.${Date.now()}.${Math.floor(Math.random() * 1000000000)}`;
  document.cookie = `_fbp=${newFbp};path=/;max-age=${30 * 24 * 60 * 60};SameSite=Lax`;
  return newFbp;
}

function generateFbc(fbclid) {
  if (!fbclid) return null;
  return `fb.1.${Date.now()}.${fbclid}`;
}

function getUrlParams() {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
    utm_content: params.get('utm_content') || '',
    utm_term: params.get('utm_term') || '',
    fbclid: params.get('fbclid') || '',
  };
}

/**
 * Inicializálja vagy frissíti a követési adatokat.
 * Első híváskor rögzíti az érkezési adatokat; későbbi hívások csak fbc-t frissíthetnek.
 */
export function initTracking() {
  if (typeof window === 'undefined') return null;

  let stored = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) stored = JSON.parse(raw);
  } catch (e) { /* ignore */ }

  const urlParams = getUrlParams();

  // Csak első látogatáskor rögzítjük
  if (!stored.first_landing_url) {
    stored.first_landing_url = window.location.href;
    stored.first_visit_timestamp = new Date().toISOString();
  }

  // UTM paraméterek: mindig felülírjuk, ha vannak az URL-ben (új kampány lehet)
  Object.keys(urlParams).forEach(key => {
    if (urlParams[key]) stored[key] = urlParams[key];
  });

  // fbp cookie generálása ha nincs
  if (!stored.fbp) {
    stored.fbp = generateFbp();
  }

  // fbc generálása fbclid-ből
  if (urlParams.fbclid && !stored.fbc) {
    stored.fbc = generateFbc(urlParams.fbclid);
  }

  // Referrer csak ha még nincs
  if (!stored.referrer) {
    stored.referrer = document.referrer || '';
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  } catch (e) { /* ignore */ }

  return stored;
}

/**
 * Visszaadja az összes követési adatot a beküldéshez.
 */
export function getTrackingData() {
  if (typeof window === 'undefined') return {};

  let stored = {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) stored = JSON.parse(raw);
  } catch (e) { /* ignore */ }

  return {
    utm_source: stored.utm_source || '',
    utm_medium: stored.utm_medium || '',
    utm_campaign: stored.utm_campaign || '',
    utm_content: stored.utm_content || '',
    utm_term: stored.utm_term || '',
    fbclid: stored.fbclid || '',
    fbp: stored.fbp || '',
    fbc: stored.fbc || '',
    first_landing_url: stored.first_landing_url || '',
    submission_url: window.location.href,
    referrer: stored.referrer || document.referrer || '',
    first_visit_timestamp: stored.first_visit_timestamp || '',
  };
}

/**
 * Visszaadja a cookie consent állapotát (a CookieBanner-rel integrálva).
 */
export function getCookieConsent() {
  try {
    const raw = localStorage.getItem('dtt_cookie_consent');
    if (!raw) return { marketing: false, timestamp: null };
    if (raw === 'accepted') return { marketing: true, timestamp: null };
    if (raw === 'declined') return { marketing: false, timestamp: null };
    const parsed = JSON.parse(raw);
    return {
      marketing: !!parsed.marketing,
      timestamp: parsed.timestamp || null,
    };
  } catch (e) {
    return { marketing: false, timestamp: null };
  }
}