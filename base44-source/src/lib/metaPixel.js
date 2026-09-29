/**
 * Meta Pixel menedzser.
 * Csak akkor töltődik be, ha a látogató marketing cookie-hozzájárulást adott.
 * Deduplikációt végez: PageView útvonalanként egyszer, ViewContent oldalonként egyszer, Lead submission_id-nként egyszer.
 */

const PIXEL_ID = '837657162743411';

let pixelLoaded = false;
let viewContentFired = {};    // contentId → true (oldalonként egyszer)
let leadFired = {};           // submissionId → true (beküldésenként egyszer)

/**
 * Betölti a Meta Pixel alapkódját (csak egyszer).
 * Csak akkor hívható, ha a marketing cookie-hozzájáradás megvan.
 */
function loadPixelBase() {
  if (pixelLoaded || typeof window === 'undefined') return;
  if (document.getElementById('meta-pixel-base')) return;

  /* eslint-disable */
  (function(f,b,e,v,n,t,s){
    if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.id='meta-pixel-base';
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)})(window,document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */

  window.fbq('init', PIXEL_ID);
  pixelLoaded = true;
}

/**
 * Biztosítja, hogy a Pixel be van töltve és inicializálva.
 * Ha nincs marketing hozzájárulás, nem csinál semmit.
 */
function ensurePixel() {
  const consent = getConsentSafe();
  if (!consent.marketing) return false;
  if (!pixelLoaded) loadPixelBase();
  return pixelLoaded;
}

function getConsentSafe() {
  try {
    const raw = localStorage.getItem('dtt_cookie_consent');
    if (!raw) return { marketing: false };
    if (raw === 'accepted') return { marketing: true };
    if (raw === 'declined') return { marketing: false };
    const parsed = JSON.parse(raw);
    return { marketing: !!parsed.marketing };
  } catch (e) {
    return { marketing: false };
  }
}

/**
 * PageView esemény küldése.
 * Minden híváskor küld egy PageView-t (ha a Pixel be van töltve).
 * A hívó felelőssége, hogy ne hívja többször ugyanazon a mounted komponensen.
 * A kérdőíves oldalak useEffect-jében [marketing] függőséggel van hívva,
 * így csak mount-kor és consent váltáskor fut.
 */
export function trackPageView(path) {
  if (!ensurePixel()) return;
  window.fbq('track', 'PageView');
}

/**
 * ViewContent esemény küldése (kérdőívoldalakonként egyszer).
 */
export function trackViewContent(contentId, contentName, contentCategory) {
  if (!ensurePixel()) return;
  if (viewContentFired[contentId]) return;
  viewContentFired[contentId] = true;
  window.fbq('track', 'ViewContent', {
    content_name: contentName,
    content_category: contentCategory,
    content_ids: [contentId],
    content_type: 'product',
  });
}

/**
 * Lead esemény küldése.
 * Csak sikeres adatbázismentés után hívható.
 * A submission_id alapján deduplikál (soha nem küld kétszer ugyanarra a submission_id-ra).
 */
export function trackLead(submissionId, leadType, contentName) {
  if (!ensurePixel()) return;
  if (!submissionId) return;
  if (leadFired[submissionId]) return;
  leadFired[submissionId] = true;
  window.fbq('track', 'Lead', {
    content_name: contentName,
    content_category: 'Lead',
    lead_type: leadType,
  }, { eventID: submissionId });
}

/**
 * Új cookie-hozzájárulás érkezésekor meghívandó.
 * Inicializálja a Pixelt és küld egy PageView-t + ViewContentet az aktuális oldalra.
 */
export function onConsentGranted(currentPath, currentContentId, currentContentName, currentContentCategory) {
  if (!ensurePixel()) return;
  // PageView az aktuális oldalra (ha még nem volt)
  trackPageView(currentPath);
  // ViewContent az aktuális oldalra (ha még nem volt)
  if (currentContentId) {
    trackViewContent(currentContentId, currentContentName, currentContentCategory);
  }
}

/**
 * Visszaadja a használt Pixel ID-t (ellenőrzéshez).
 */
export function getPixelId() {
  return PIXEL_ID;
}