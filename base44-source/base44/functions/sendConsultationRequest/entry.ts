import { createClientFromRequest } from 'npm:@base44/sdk@0.8.25';

const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const MIN_FILL_TIME_MS = 2000;

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateLimitMap.get(ip) || { count: 0, resetAt: now + RATE_LIMIT_WINDOW_MS };
  if (now > entry.resetAt) { entry.count = 0; entry.resetAt = now + RATE_LIMIT_WINDOW_MS; }
  entry.count++;
  rateLimitMap.set(ip, entry);
  return entry.count <= RATE_LIMIT_MAX;
}

function sanitize(str, maxLen = 5000) {
  if (str === null || str === undefined) return '';
  return String(str).trim().slice(0, maxLen);
}

function sanitizeArray(arr, maxLen = 5000) {
  if (!Array.isArray(arr)) return [];
  return arr.map(item => sanitize(item, maxLen)).filter(Boolean);
}

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

async function sendResendEmail({ to, subject, html, fromName }) {
  const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
  if (!RESEND_API_KEY) throw new Error('RESEND_API_KEY not configured');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: `${fromName} <info@digitalistudaster.hu>`,
      to,
      subject,
      html,
    }),
  });

  const data = await res.json();
  console.log('Resend response:', JSON.stringify(data));

  if (!res.ok) {
    throw new Error(`Resend error ${res.status}: ${JSON.stringify(data)}`);
  }
  return data;
}

async function syncToHubSpot(data) {
  const HUBSPOT_TOKEN = Deno.env.get('HUBSPOT_API_TOKEN');
  if (!HUBSPOT_TOKEN) { console.warn('HUBSPOT_API_TOKEN not set – skipping'); return; }

  const props = {
    firstname: data.firstName,
    lastname: data.lastName,
    email: data.email,
    phone: data.phone,
    lifecyclestage: 'lead',
    hs_lead_status: 'NEW',
    source_page: data.sourcePage || '',
    utm_source: data.utmSource || '',
    utm_medium: data.utmMedium || '',
    utm_campaign: data.utmCampaign || '',
  };
  if (data.leadType) props.leadsource = data.leadType;

  const searchRes = await fetch('https://api.hubapi.com/crm/v3/objects/contacts/search', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${HUBSPOT_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ filterGroups: [{ filters: [{ propertyName: 'email', operator: 'EQ', value: data.email }] }] }),
  });
  const searchData = await searchRes.json();
  const contactId = searchData.results?.[0]?.id;

  if (contactId) {
    await fetch(`https://api.hubapi.com/crm/v3/objects/contacts/${contactId}`, {
      method: 'PATCH',
      headers: { 'Authorization': `Bearer ${HUBSPOT_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ properties: props }),
    });
    console.log('HubSpot contact updated:', contactId);
  } else {
    const createRes = await fetch('https://api.hubapi.com/crm/v3/objects/contacts', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${HUBSPOT_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ properties: props }),
    });
    const created = await createRes.json();
    console.log('HubSpot contact created, id:', created.id, 'status:', createRes.status);
  }
}

// ─── WEBOLDAL LEADMINŐSÍTÉS ───────────────────────────────
function computeWeboldalLeadScore(d) {
  let pts = 0;
  // Költségkeret (max 35)
  const keretMap = { '200 000 Ft alatt': 5, '200 000-400 000 Ft': 15, '400 000-700 000 Ft': 25, '700 000-1 200 000 Ft': 30, '1 200 000 Ft felett': 35, 'Még nem tudom': 5 };
  pts += keretMap[d.keret] || 0;
  // Indulási határidő (max 25)
  const indMap = { '1 hónapon belül': 25, '1-3 hónapon belül': 18, '3-6 hónapon belül': 10, 'Később': 5, 'Még nincs konkrét időpont': 3 };
  pts += indMap[d.indulas] || 0;
  // Előkészítettség (max 20)
  const arculatMap = { 'Igen, minden megvan': 7, 'Részben megvan': 4, 'Nincs még': 0, 'Segítség kell ebben is': 2 };
  pts += arculatMap[d.van_logo_arculat] || 0;
  pts += arculatMap[d.vannak_szovegek] || 0;
  pts += arculatMap[d.vannak_fotok] || 0;
  pts = Math.min(pts, 20 + (keretMap[d.keret] || 0) + (indMap[d.indulas] || 0));
  // Cél egyértelműsége (max 10)
  if (d.cel_uj_vagy_megujit && d.cel_uj_vagy_megujit !== 'Még nem tudom') pts += 10;
  if (d.fo_feladat) pts += 5;
  pts = Math.min(pts, 100);
  if (pts >= 60) return 'Hot';
  if (pts >= 35) return 'Warm';
  return 'Cold';
}

function nextStepFor(score) {
  if (score === 'Hot') return 'Személyes kapcsolatfelvétel / telefon';
  if (score === 'Warm') return 'Ajánlat + kérdéspontosítás';
  return 'Edukációs e-mail / konzultációs ajánlat';
}

function scoreBadge(score) {
  const colors = {
    Hot: { bg: '#FEE2E2', color: '#991B1B', label: '🔥 HOT lead' },
    Warm: { bg: '#FEF3C7', color: '#92400E', label: '⚡ WARM lead' },
    Cold: { bg: '#E0E7FF', color: '#3730A3', label: '❄️ COLD lead' },
  };
  const c = colors[score] || colors.Cold;
  return `<span style="display:inline-block;background:${c.bg};color:${c.color};font-size:12px;font-weight:800;padding:5px 14px;border-radius:999px;">${c.label}</span>`;
}

function buildWeboldalAdminHtml(d, score, nextStep) {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"></head>
<body style="font-family:Arial,sans-serif;background:#f9fafb;padding:24px;">
<div style="max-width:640px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
  <div style="background:linear-gradient(135deg,#7C3AED,#3B1E54);padding:24px 28px;">
    <h1 style="color:#fff;margin:0 0 6px;font-size:18px;">🌐 Új weboldal felmérő érkezett</h1>
    <p style="color:rgba(255,255,255,0.8);margin:0;font-size:12px;">${new Date().toLocaleString('hu-HU', { timeZone: 'Europe/Budapest' })}</p>
    <div style="margin-top:10px;">${scoreBadge(score)}</div>
    <span style="display:inline-block;background:rgba(255,255,255,0.2);color:#fff;font-size:11px;font-weight:700;padding:3px 10px;border-radius:999px;margin-top:8px;">weboldal_ajanlatkeres</span>
  </div>
  <div style="padding:24px 28px;">
    <h3 style="margin:0 0 10px;font-size:13px;color:#374151;text-transform:uppercase;letter-spacing:0.05em;">Kapcsolattartó</h3>
    <table style="width:100%;border-collapse:collapse;font-size:13px;">
      <tr><td style="padding:5px 12px 5px 0;color:#6b7280;width:160px;">Név:</td><td style="color:#111827;font-weight:600;">${escapeHtml(d.lastName)} ${escapeHtml(d.firstName)}</td></tr>
      <tr><td style="padding:5px 12px 5px 0;color:#6b7280;">E-mail:</td><td style="color:#111827;font-weight:600;">${escapeHtml(d.email)}</td></tr>
      <tr><td style="padding:5px 12px 5px 0;color:#6b7280;">Telefon:</td><td style="color:#111827;">${escapeHtml(d.phone)}</td></tr>
    </table>
    <h3 style="margin:18px 0 10px;font-size:13px;color:#374151;text-transform:uppercase;letter-spacing:0.05em;">Válaszok</h3>
    <pre style="background:#F9FAFB;border:1px solid #E5E7EB;border-radius:10px;padding:16px;font-size:12px;line-height:1.6;white-space:pre-wrap;font-family:Arial,sans-serif;color:#111827;margin:0;">${escapeHtml(d.message || '-')}</pre>
    <div style="margin-top:16px;background:#FFF7F0;border-left:4px solid #FF7A1A;border-radius:8px;padding:12px 16px;">
      <p style="margin:0;font-size:13px;color:#374151;"><strong>Javasolt következő lépés:</strong> ${escapeHtml(nextStep)}</p>
    </div>
  </div>
</div>
</body></html>`;
}

function buildWeboldalConfirmHtml(firstName) {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"></head>
<body style="font-family:Arial,sans-serif;background:#f9fafb;padding:24px;">
<div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
  <div style="background:linear-gradient(135deg,#7C3AED,#3B1E54);padding:24px 28px;text-align:center;">
    <div style="font-size:28px;margin-bottom:6px;">🌐</div>
    <h1 style="color:#fff;margin:0;font-size:18px;">Megérkezett a weboldal kérdőíved</h1>
  </div>
  <div style="padding:28px;">
    <p style="font-size:15px;color:#374151;">Kedves <strong>${escapeHtml(firstName)}</strong>!</p>
    <p style="font-size:15px;color:#374151;line-height:1.7;">Köszönöm, megérkezett a weboldal kérdőíved.</p>
    <p style="font-size:15px;color:#374151;line-height:1.7;">Átnézem a válaszaidat, az inspirációkat és a vállalkozásod céljait, majd jelentkezem egy személyre szabott javaslattal.</p>
    <p style="font-size:15px;color:#374151;line-height:1.7;">A cél nem az, hogy csak „legyen egy weboldal”, hanem hogy olyan online felület készüljön, ami bizalmat épít, érthetően mutatja be az ajánlatodat, és segít érdeklődőket vagy vásárlókat hozni.</p>
    <div style="text-align:center;margin:24px 0;">
      <a href="https://digitalistudaster.hu/weboldal-keszites" style="background:linear-gradient(135deg,#FF7A1A,#C2410C);color:#fff;padding:14px 32px;border-radius:10px;text-decoration:none;font-weight:700;display:inline-block;">Megnézem a weboldal készítés oldalt</a>
    </div>
    <p style="font-size:13px;color:#6b7280;text-align:center;">Bartos Balázs · info@digitalistudaster.hu · +36 30 159 5952</p>
  </div>
</div>
</body></html>`;
}

// ─── WEBSHOP LEADMINŐSÍTÉS ────────────────────────────────
function computeWebshopLeadScore(d) {
  let pts = 0;
  // Költségkeret (max 35)
  const keretMap = { '300 000 Ft alatt': 5, '300 000-600 000 Ft': 15, '600 000-1 000 000 Ft': 25, '1 000 000-2 000 000 Ft': 30, '2 000 000 Ft felett': 35, 'Még nem tudom': 5 };
  pts += keretMap[d.keret] || 0;
  // Indulási határidő (max 25)
  const indMap = { '1 hónapon belül': 25, '1-3 hónapon belül': 18, '3-6 hónapon belül': 10, 'Később': 5, 'Még nincs konkrét időpont': 3 };
  pts += indMap[d.indulas] || 0;
  // Előkészítettség (max 20)
  const arculatMap = { 'Igen, minden megvan': 7, 'Részben megvan': 4, 'Nincs még': 0, 'Segítség kell ebben is': 2 };
  pts += arculatMap[d.van_logo] || 0;
  pts += arculatMap[d.vannak_fotok] || 0;
  pts = Math.min(pts, 20 + (keretMap[d.keret] || 0) + (indMap[d.indulas] || 0));
  // Terméktípus egyértelmű (max 10)
  if (d.termek_tipus && d.termek_tipus !== 'Többféle') pts += 10;
  else if (d.termek_tipus === 'Többféle') pts += 5;
  pts = Math.min(pts, 100);
  if (pts >= 60) return 'Hot';
  if (pts >= 35) return 'Warm';
  return 'Cold';
}

function buildWebshopAdminHtml(d, score, nextStep) {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"></head>
<body style="font-family:Arial,sans-serif;background:#f9fafb;padding:24px;">
<div style="max-width:640px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
  <div style="background:linear-gradient(135deg,#FF7A1A,#C2410C);padding:24px 28px;">
    <h1 style="color:#fff;margin:0 0 6px;font-size:18px;">🛒 Új webshop felmérő érkezett</h1>
    <p style="color:rgba(255,255,255,0.85);margin:0;font-size:12px;">${new Date().toLocaleString('hu-HU', { timeZone: 'Europe/Budapest' })}</p>
    <div style="margin-top:10px;">${scoreBadge(score)}</div>
    <span style="display:inline-block;background:rgba(255,255,255,0.2);color:#fff;font-size:11px;font-weight:700;padding:3px 10px;border-radius:999px;margin-top:8px;">webshop_ajanlatkeres</span>
  </div>
  <div style="padding:24px 28px;">
    <h3 style="margin:0 0 10px;font-size:13px;color:#374151;text-transform:uppercase;letter-spacing:0.05em;">Kapcsolattartó</h3>
    <table style="width:100%;border-collapse:collapse;font-size:13px;">
      <tr><td style="padding:5px 12px 5px 0;color:#6b7280;width:160px;">Név:</td><td style="color:#111827;font-weight:600;">${escapeHtml(d.lastName)} ${escapeHtml(d.firstName)}</td></tr>
      <tr><td style="padding:5px 12px 5px 0;color:#6b7280;">E-mail:</td><td style="color:#111827;font-weight:600;">${escapeHtml(d.email)}</td></tr>
      <tr><td style="padding:5px 12px 5px 0;color:#6b7280;">Telefon:</td><td style="color:#111827;">${escapeHtml(d.phone)}</td></tr>
    </table>
    <h3 style="margin:18px 0 10px;font-size:13px;color:#374151;text-transform:uppercase;letter-spacing:0.05em;">Válaszok</h3>
    <pre style="background:#F9FAFB;border:1px solid #E5E7EB;border-radius:10px;padding:16px;font-size:12px;line-height:1.6;white-space:pre-wrap;font-family:Arial,sans-serif;color:#111827;margin:0;">${escapeHtml(d.message || '-')}</pre>
    <div style="margin-top:16px;background:#FFF7F0;border-left:4px solid #FF7A1A;border-radius:8px;padding:12px 16px;">
      <p style="margin:0;font-size:13px;color:#374151;"><strong>Javasolt következő lépés:</strong> ${escapeHtml(nextStep)}</p>
    </div>
  </div>
</div>
</body></html>`;
}

function buildWebshopConfirmHtml(firstName) {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"></head>
<body style="font-family:Arial,sans-serif;background:#f9fafb;padding:24px;">
<div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
  <div style="background:linear-gradient(135deg,#FF7A1A,#C2410C);padding:24px 28px;text-align:center;">
    <div style="font-size:28px;margin-bottom:6px;">🛒</div>
    <h1 style="color:#fff;margin:0;font-size:18px;">Megérkezett a webshop kérdőíved</h1>
  </div>
  <div style="padding:28px;">
    <p style="font-size:15px;color:#374151;">Kedves <strong>${escapeHtml(firstName)}</strong>!</p>
    <p style="font-size:15px;color:#374151;line-height:1.7;">Köszönöm, megérkezett a webshop kérdőíved.</p>
    <p style="font-size:15px;color:#374151;line-height:1.7;">Átnézem a válaszaidat, a termékeket, a szükséges funkciókat és az indulási célokat, majd jelentkezem egy személyre szabott javaslattal.</p>
    <p style="font-size:15px;color:#374151;line-height:1.7;">A cél nem az, hogy csak „legyen egy webshop”, hanem hogy olyan rendszer készüljön, amit kezelni is lehet, ami bizalmot épít, és ami valóban segíti az értékesítést.</p>
    <div style="text-align:center;margin:24px 0;">
      <a href="https://digitalistudaster.hu/webshop-keszites" style="background:linear-gradient(135deg,#FF7A1A,#C2410C);color:#fff;padding:14px 32px;border-radius:10px;text-decoration:none;font-weight:700;display:inline-block;">Megnézem a webshop készítés oldalt</a>
    </div>
    <p style="font-size:13px;color:#6b7280;text-align:center;">Bartos Balázs · info@digitalistudaster.hu · +36 30 159 5952</p>
  </div>
</div>
</body></html>`;
}

// ─── GENERIC (egyéb űrlapok) ───────────────────────────────
function buildAdminHtml(d) {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"></head>
<body style="font-family:Arial,sans-serif;background:#f9fafb;padding:24px;">
<div style="max-width:600px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;">
  <div style="background:linear-gradient(135deg,#FF7A1A,#3B1E54);padding:24px 28px;">
    <h1 style="color:#fff;margin:0;font-size:20px;">Uj megkereses erkezett</h1>
    <p style="color:rgba(255,255,255,0.8);margin:4px 0 0;font-size:13px;">${new Date().toLocaleString('hu-HU', { timeZone: 'Europe/Budapest' })}</p>
  </div>
  <div style="padding:24px 28px;">
    <table style="width:100%;border-collapse:collapse;font-size:14px;">
      <tr><td style="padding:6px 12px 6px 0;color:#6b7280;width:150px;">Nev:</td><td style="color:#111827;font-weight:600;">${escapeHtml(d.lastName)} ${escapeHtml(d.firstName)}</td></tr>
      <tr><td style="padding:6px 12px 6px 0;color:#6b7280;">Email:</td><td style="color:#111827;font-weight:600;">${escapeHtml(d.email)}</td></tr>
      <tr><td style="padding:6px 12px 6px 0;color:#6b7280;">Telefon:</td><td style="color:#111827;">${escapeHtml(d.phone)}</td></tr>
      <tr><td style="padding:6px 12px 6px 0;color:#6b7280;">Erdeklodes:</td><td style="color:#111827;">${escapeHtml(d.interest || '-')}</td></tr>
      <tr><td style="padding:6px 12px 6px 0;color:#6b7280;">Uzenet:</td><td style="color:#111827;">${escapeHtml(d.message || '-')}</td></tr>
      <tr><td style="padding:6px 12px 6px 0;color:#6b7280;">Forma tipusa:</td><td style="color:#111827;">${escapeHtml(d.formType)}</td></tr>
      <tr><td style="padding:6px 12px 6px 0;color:#6b7280;">Forras oldal:</td><td style="color:#111827;">${escapeHtml(d.sourcePage || '-')}</td></tr>
      <tr><td style="padding:6px 12px 6px 0;color:#6b7280;">UTM source:</td><td style="color:#111827;">${escapeHtml(d.utmSource || '-')}</td></tr>
      <tr><td style="padding:6px 12px 6px 0;color:#6b7280;">Marketing:</td><td style="color:#111827;">${d.marketingConsent ? 'Igen' : 'Nem'}</td></tr>
    </table>
  </div>
</div>
</body></html>`;
}

function buildConfirmHtml(firstName) {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"></head>
<body style="font-family:Arial,sans-serif;background:#f9fafb;padding:24px;">
<div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;">
  <div style="background:linear-gradient(135deg,#FF7A1A,#3B1E54);padding:24px 28px;text-align:center;">
    <h1 style="color:#fff;margin:0;font-size:20px;">Megkaptuk a megkeresesedet!</h1>
  </div>
  <div style="padding:28px;">
    <p style="font-size:15px;color:#374151;">Kedves <strong>${escapeHtml(firstName)}</strong>!</p>
    <p style="font-size:15px;color:#374151;line-height:1.7;">Koszonom, megerkezett a megkeresesed a Digitalis TudasTerhez. Hamarosan jelentkezem!</p>
    <p style="font-size:15px;color:#374151;line-height:1.7;">Addig is erness korbe az oldalon – tanfolyamokat, digitalis szolgaltatasokat es hasznos cikkeket is talalsz.</p>
    <div style="text-align:center;margin:24px 0;">
      <a href="https://digitalistudaster.hu" style="background:#FF7A1A;color:#fff;padding:14px 32px;border-radius:10px;text-decoration:none;font-weight:700;">Fedezd fel az oldalt</a>
    </div>
    <p style="font-size:13px;color:#6b7280;text-align:center;">Bartos Balazs &middot; info@digitalistudaster.hu &middot; +36 70 774 2169</p>
  </div>
</div>
</body></html>`;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type,authorization' } });
  }

  try {
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('cf-connecting-ip') || 'unknown';
    if (!checkRateLimit(ip)) {
      console.warn('Rate limit exceeded for IP:', ip);
      return Response.json({ error: 'Túl sok kérés. Várj 10 percet.' }, { status: 429 });
    }

    let body;
    try { body = await req.json(); } catch { return Response.json({ error: 'Invalid request body.' }, { status: 400 }); }

    const {
      website,
      firstName, lastName, email, phone,
      interest, message, formType, sourcePage,
      utmSource, utmMedium, utmCampaign, utmContent, utmTerm,
      fbclid, fbp, fbc,
      first_landing_url, submission_url, first_visit_timestamp,
      gdprConsent, marketingConsent, marketingConsentState,
      userAgent, referrer,
      leadType, submissionId,
      szerep, projekt_erettseg, egyszeri_keret, havi_keret, indulas, van_weboldal, mit_szeretned, legnagyobb_akadaly, termekanyag_keszseg,
      keret, cel_uj_vagy_megujit, fo_feladat, van_logo_arculat, vannak_szovegek, vannak_fotok,
      uj_vagy_megujit, termek_tipus, van_logo, vannak_fotok: vannak_fotok_ws,
      formOpenTime, cookieConsentTimestamp,
    } = body;

    // Honeypot - silently succeed for bots
    if (website) {
      console.warn('Honeypot triggered from IP:', ip);
      return Response.json({ success: true });
    }

    // Sanitize all inputs
    const data = {
      firstName: sanitize(firstName),
      lastName: sanitize(lastName),
      email: sanitize(email).toLowerCase(),
      phone: sanitize(phone),
      interest: sanitize(interest),
      message: sanitize(message, 20000),
      formType: sanitize(formType) || 'Kapcsolatfelvetel',
      sourcePage: sanitize(sourcePage),
      utmSource: sanitize(utmSource),
      utmMedium: sanitize(utmMedium),
      utmCampaign: sanitize(utmCampaign),
      gdprConsent: !!gdprConsent,
      marketingConsent: !!marketingConsent,
      leadType: sanitize(leadType),
      szerep: sanitize(szerep),
      projekt_erettseg: sanitize(projekt_erettseg),
      egyszeri_keret: sanitize(egyszeri_keret),
      havi_keret: sanitize(havi_keret),
      indulas: sanitize(indulas),
      van_weboldal: sanitize(van_weboldal),
      mit_szeretned: sanitize(mit_szeretned),
      legnagyobb_akadaly: sanitize(legnagyobb_akadaly),
      termekanyag_keszseg: sanitize(termekanyag_keszseg),
    };

    // Validation - phone is optional for weboldal/webshop questionnaires
    if (!data.firstName || !data.lastName) return Response.json({ error: 'A név megadása kötelező.' }, { status: 400 });
    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return Response.json({ error: 'Érvényes e-mail cím szükséges.' }, { status: 400 });
    if (!gdprConsent) return Response.json({ error: 'Az adatkezelési tájékoztató elfogadása kötelező.' }, { status: 400 });

    // Fill time check - flag suspiciously fast submissions
    const fillTime = formOpenTime ? Date.now() - formOpenTime : null;
    const isSuspicious = fillTime !== null && fillTime < MIN_FILL_TIME_MS;
    if (isSuspicious) console.warn('Suspicious fill time:', fillTime, 'ms from IP:', ip);

    console.log('Form submission from:', data.email, '| form:', data.formType, '| leadType:', data.leadType || '-', '| suspicious:', isSuspicious);

    // Determine lead score for weboldal/webshop
    const isWeboldal = data.leadType === 'weboldal_ajanlatkeres';
    const isWebshop = data.leadType === 'webshop_ajanlatkeres';
    const isQualified = isWeboldal || isWebshop;
    const score = isWeboldal ? computeWeboldalLeadScore(data) : (isWebshop ? computeWebshopLeadScore(data) : null);
    const nextStep = isQualified ? nextStepFor(score) : null;

    // 1. Save to Lead entity FIRST - this is the source of truth
    let leadId = null;
    try {
      const base44 = createClientFromRequest(req);
      const leadRecord = await base44.asServiceRole.entities.Lead.create({
        name: `${data.lastName} ${data.firstName}`.trim(),
        email: data.email,
        phone: data.phone,
        form_type: isWebshop ? 'webshop' : (isWeboldal ? 'weboldal' : 'consultation'),
        lead_data: JSON.stringify({ ...data, submissionId, fbclid, fbp, fbc, first_landing_url, submission_url, first_visit_timestamp, cookieConsentTimestamp }),
        lead_score: score || '',
        status: isSuspicious ? 'pending_review' : 'new',
        marketing_consent: data.marketingConsent,
        gdpr_consent: true,
        source_page: data.sourcePage,
        ip_address: ip,
        user_agent: userAgent || req.headers.get('user-agent') || '',
      });
      leadId = leadRecord?.id;
      console.log('Lead saved:', leadId);
    } catch (leadErr) {
      console.error('Lead save FAILED:', leadErr.message);
    }

    // 2. HubSpot sync (non-blocking)
    syncToHubSpot(data).catch(err => console.error('HubSpot sync failed:', err.message));

    // 3. Admin email - failure does NOT invalidate the saved lead
    console.log('Sending admin email to info@digitalistudaster.hu...');
    try {
      let adminSubject, adminHtml;
      if (isWeboldal) {
        adminSubject = `Új ${score} lead - Weboldal - ${data.lastName} ${data.firstName}`;
        adminHtml = buildWeboldalAdminHtml(data, score, nextStep);
      } else if (isWebshop) {
        adminSubject = `Új ${score} lead - Webshop - ${data.lastName} ${data.firstName}`;
        adminHtml = buildWebshopAdminHtml(data, score, nextStep);
      } else {
        adminSubject = `Új megkeresés: ${data.lastName} ${data.firstName} – ${data.interest || data.formType}`;
        adminHtml = buildAdminHtml(data);
      }

      const adminEmailResult = await sendResendEmail({
        to: 'info@digitalistudaster.hu',
        subject: adminSubject,
        html: adminHtml,
        fromName: 'Digitalis TudasTer',
      });
      console.log('Admin email sent, id:', adminEmailResult?.id, isQualified ? `| lead: ${score}` : '');
    } catch (emailErr) {
      console.error('Admin email FAILED (lead already saved):', emailErr.message);
    }

    // 4. Visitor confirmation email (non-blocking)
    console.log('Sending confirmation email to:', data.email);
    let confirmSubject, confirmHtml;
    if (isWeboldal) {
      confirmSubject = 'Megérkezett a weboldal kérdőíved – Digitális TudásTér';
      confirmHtml = buildWeboldalConfirmHtml(data.firstName);
    } else if (isWebshop) {
      confirmSubject = 'Megérkezett a webshop kérdőíved – Digitális TudásTér';
      confirmHtml = buildWebshopConfirmHtml(data.firstName);
    } else {
      confirmSubject = 'Megkaptuk a megkeresesedet – Digitalis TudasTer';
      confirmHtml = buildConfirmHtml(data.firstName);
    }
    sendResendEmail({
      to: data.email,
      subject: confirmSubject,
      html: confirmHtml,
      fromName: 'Bartos Balazs – Digitalis TudasTer',
    }).then(r => console.log('Confirmation sent, id:', r?.id))
      .catch(err => console.error('Confirmation email failed (non-blocking):', err.message));

    return Response.json({ success: true, leadId, submissionId });

  } catch (error) {
    console.error('sendConsultationRequest unhandled error:', error.message);
    console.error('Stack:', error.stack);
    return Response.json({ error: 'Szerverhiba. Kerlek probald ujra.' }, { status: 500 });
  }
});