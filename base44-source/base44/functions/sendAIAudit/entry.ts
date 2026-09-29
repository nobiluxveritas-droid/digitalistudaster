import { createClientFromRequest } from 'npm:@base44/sdk@0.8.31';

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

function esc(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function row(label, value) {
  if (value === null || value === undefined || value === '' || (Array.isArray(value) && value.length === 0)) return '';
  const display = Array.isArray(value) ? value.join(', ') : value;
  return `<tr>
    <td style="padding:6px 12px 6px 0;color:#6b7280;width:220px;vertical-align:top;font-size:13px;">${label}</td>
    <td style="color:#111827;font-weight:600;font-size:13px;white-space:pre-wrap;">${esc(display)}</td>
  </tr>`;
}

function section(title) {
  return `<h3 style="margin:18px 0 10px;font-size:13px;color:#374151;text-transform:uppercase;letter-spacing:0.05em;">${title}</h3>`;
}

async function sendEmail({ to, subject, html, fromName }) {
  const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY');
  if (!RESEND_API_KEY) throw new Error('RESEND_API_KEY not configured');
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: `${fromName} <info@digitalistudaster.hu>`, to, subject, html }),
  });
  const data = await res.json();
  console.log('Resend response:', JSON.stringify(data));
  if (!res.ok) throw new Error(`Resend error ${res.status}: ${JSON.stringify(data)}`);
  return data;
}

function computeLeadScore(d) {
  let pts = 0;
  // Költségkeret (max 35)
  const keretMap = { '100 000 Ft alatt': 5, '100 000-300 000 Ft': 15, '300 000-700 000 Ft': 25, '700 000-1 500 000 Ft': 30, '1 500 000 Ft felett': 35, 'Még nem tudom': 5 };
  pts += keretMap[d.keret] || 0;
  // Mikorra (max 25)
  const mikMap = { '1 hónapon belül': 25, '1-3 hónapon belül': 18, '3-6 hónapon belül': 10, 'Később': 5, 'Még nincs konkrét időpont': 3 };
  pts += mikMap[d.mikorra] || 0;
  // Heti időráfordítás (max 20)
  const hetiMap = { '1-3 óra': 5, '4-10 óra': 10, '11-20 óra': 15, '20 óránál több': 20, 'Nem tudom megbecsülni': 3 };
  pts += hetiMap[d.heti_ido] || 0;
  // Döntési jogosultság (max 15)
  const dontesMap = { 'Igen, én döntök': 15, 'Másokkal közösen döntünk': 8, 'Információt gyűjtök': 3 };
  pts += dontesMap[d.dontes] || 0;
  // Folyamatok száma (max 5)
  const folyamatokSzama = Array.isArray(d.folyamatok) ? d.folyamatok.length : 0;
  pts += Math.min(folyamatokSzama * 2, 5);
  pts = Math.min(pts, 100);
  if (pts >= 60) return 'Hot';
  if (pts >= 35) return 'Warm';
  return 'Cold';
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

function buildAdminHtml(d, score) {
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"></head>
<body style="font-family:Arial,sans-serif;background:#f9fafb;padding:24px;">
<div style="max-width:680px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
  <div style="background:linear-gradient(135deg,#FF7A1A,#3B1E54);padding:24px 28px;">
    <h1 style="color:#fff;margin:0 0 6px;font-size:18px;">🤖 Új AI automatizációs felmérő érkezett</h1>
    <p style="color:rgba(255,255,255,0.8);margin:0;font-size:12px;">${new Date().toLocaleString('hu-HU', { timeZone: 'Europe/Budapest' })}</p>
    <div style="margin-top:10px;">${scoreBadge(score)}</div>
    <span style="display:inline-block;background:rgba(255,255,255,0.2);color:#fff;font-size:11px;font-weight:700;padding:3px 10px;border-radius:999px;margin-top:8px;">ai_automatizacio_cegeknek</span>
  </div>
  <div style="padding:24px 28px;">
    ${section('Kapcsolattartó')}
    <table style="width:100%;border-collapse:collapse;">
      ${row('Név:', d.nev)}
      ${row('Cégnév:', d.cegnev)}
      ${row('E-mail:', d.email)}
      ${row('Telefon:', d.telefon)}
      ${row('Weboldal:', d.weboldal)}
      ${row('Terület:', d.terulet)}
      ${row('Megjegyzés:', d.megjegyzes)}
    </table>
    ${section('Cél és folyamatok')}
    <table style="width:100%;border-collapse:collapse;">
      ${row('Legfontosabb cél:', d.cel)}
      ${row('Ismétlődő folyamatok:', d.folyamatok)}
      ${row('Ismétlődő feladatok (régi):', d.ismetlodoFeladatok)}
      ${row('Legnagyobb probléma (régi):', d.legnagyobb_problema)}
    </table>
    ${section('Ráfordított idő')}
    <table style="width:100%;border-collapse:collapse;">
      ${row('Heti időráfordítás:', d.heti_ido)}
      ${row('Gyakoriság:', d.gyakorisag)}
      ${row('Résztvevők száma:', d.emberek)}
    </table>
    ${section('Jelenlegi eszközök')}
    <table style="width:100%;border-collapse:collapse;">
      ${row('Rendszerek:', d.rendszerek)}
      ${row('Jelenlegi rendszerek (régi):', d.jelenlegiRendszerek)}
      ${row('Folyamat leírása:', d.folyamat_leiras)}
      ${row('Összekötni / automatizálni (régi):', d.osszekotni)}
    </table>
    ${section('Prioritás és keret')}
    <table style="width:100%;border-collapse:collapse;">
      ${row('Prioritási folyamat:', d.prioritasi_folyamat)}
      ${row('Mikorra:', d.mikorra)}
      ${row('Keret:', d.keret)}
      ${row('Döntési jogosultság:', d.dontes)}
      ${row('Sürgősség (régi):', d.surgosseg)}
      ${row('Egyszeri keret (régi):', d.egyszeri_keret)}
      ${row('Megközelítés (régi):', d.megkozelites)}
    </table>
    ${section('Hozzájárulások')}
    <table style="width:100%;border-collapse:collapse;">
      ${row('Marketing hozzájárulás:', d.marketingConsent ? 'Igen' : 'Nem')}
    </table>
  </div>
</div>
</body></html>`;
}

function buildConfirmHtml(nev) {
  const firstName = nev ? nev.split(' ').slice(1).join(' ') || nev : 'Kedves Érdeklődő';
  return `<!DOCTYPE html><html><head><meta charset="UTF-8"></head>
<body style="font-family:Arial,sans-serif;background:#f9fafb;padding:24px;">
<div style="max-width:560px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
  <div style="background:linear-gradient(135deg,#FF7A1A,#3B1E54);padding:24px 28px;text-align:center;">
    <div style="font-size:32px;margin-bottom:8px;">🤖</div>
    <h1 style="color:#fff;margin:0;font-size:18px;">Megérkezett az AI automatizációs felmérőd</h1>
  </div>
  <div style="padding:28px;">
    <p style="font-size:15px;color:#374151;">Szia!</p>
    <p style="font-size:15px;color:#374151;line-height:1.7;">Köszönöm, megérkezett az AI automatizációs felmérőd.</p>
    <p style="font-size:15px;color:#374151;line-height:1.7;">Átnézem a válaszaidat, és hamarosan jelentkezem egy személyre szabott javaslattal. Nem sablonmegoldásban gondolkodom, hanem abban, hogy a vállalkozásod működésében hol lehet valódi időt, pénzt vagy energiát spórolni.</p>
    <div style="background:#FFF7F0;border-left:4px solid #FF7A1A;padding:16px 20px;border-radius:8px;margin:20px 0;">
      <p style="margin:0;font-size:14px;color:#374151;line-height:1.6;font-style:italic;">"A cél nem az, hogy mindenáron automatizáljunk valamit, hanem az, hogy megtaláljuk azt, ami valóban időt, pénzt vagy idegrendszert spórol."</p>
      <p style="margin:8px 0 0;font-size:13px;color:#6b7280;">- Bartos Balázs, Digitális TudásTér</p>
    </div>
    <p style="font-size:14px;color:#6b7280;line-height:1.6;">Üdvözlettel:<br><strong>Bartos Balázs</strong><br>Digitális TudásTér</p>
    <div style="text-align:center;margin:24px 0;">
      <a href="https://digitalistudaster.hu/ai-automatizacio-cegeknek" style="background:linear-gradient(135deg,#FF7A1A,#C2410C);color:#fff;padding:14px 32px;border-radius:10px;text-decoration:none;font-weight:700;display:inline-block;">Megnézem az AI automatizáció oldalt</a>
    </div>
    <p style="font-size:13px;color:#6b7280;text-align:center;">Bartos Balázs · info@digitalistudaster.hu · +36 30 159 5952</p>
  </div>
</div>
</body></html>`;
}

async function syncToHubSpot(d, score) {
  const HUBSPOT_TOKEN = Deno.env.get('HUBSPOT_API_TOKEN');
  if (!HUBSPOT_TOKEN) { console.warn('HUBSPOT_API_TOKEN not set – skipping'); return; }

  const nameParts = (d.nev || '').trim().split(' ');
  const lastName = nameParts[0] || '';
  const firstName = nameParts.slice(1).join(' ') || '';
  const feladatok = Array.isArray(d.ismetlodoFeladatok) ? d.ismetlodoFeladatok.join(', ') : (d.ismetlodoFeladatok || '');
  const rendszerek = Array.isArray(d.jelenlegiRendszerek) ? d.jelenlegiRendszerek.join(', ') : (d.jelenlegiRendszerek || '');

  const props = {
    firstname: firstName,
    lastname: lastName,
    email: d.email,
    phone: d.telefon,
    company: d.cegnev || '',
    website: d.weboldal || '',
    lifecyclestage: 'lead',
    hs_lead_status: 'NEW',
    source_page: '/ai-automatizacio-felmero',
    leadsource: 'ai_automatizacio_cegeknek',
  };

  const searchRes = await fetch('https://api.hubapi.com/crm/v3/objects/contacts/search', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${HUBSPOT_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ filterGroups: [{ filters: [{ propertyName: 'email', operator: 'EQ', value: d.email }] }] }),
  });
  const searchData = await searchRes.json();
  const contactId = searchData.results?.[0]?.id;

  const noteBody = `AI automatizációs felmérő\nLead minősítés: ${score}\nTerület: ${d.terulet}\nLétszám: ${d.letszam}\nSzerep: ${d.szerep}\nDigitális érettség: ${d.digitalis_erettseg}\nIsmétlődő feladatok: ${feladatok}\nLegnagyobb probléma: ${d.legnagyobb_problema}\nHeti idő: ${d.heti_ido}\nRendszerek: ${rendszerek}\nSürgősség: ${d.surgosseg}\nEgyszeri keret: ${d.egyszeri_keret}\nHavi keret: ${d.havi_keret}\nMegközelítés: ${d.megkozelites}`;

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
    console.log('HubSpot contact created, id:', created.id);
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type,authorization' } });
  }

  try {
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('cf-connecting-ip') || 'unknown';
    if (!checkRateLimit(ip)) {
      return Response.json({ error: 'Túl sok kérés. Várj 10 percet.' }, { status: 429 });
    }

    let body;
    try { body = await req.json(); } catch { return Response.json({ error: 'Hibás kérés.' }, { status: 400 }); }

    const {
      nev, cegnev, email, telefon, weboldal, terulet,
      letszam, szerep, digitalis_erettseg,
      ismetlodoFeladatok, legnagyobb_problema, heti_ido, legfontosabb_eredmeny,
      jelenlegiRendszerek, osszekotni,
      surgosseg, egyszeri_keret, havi_keret, megkozelites,
      cel, folyamatok, gyakorisag, emberek, rendszerek, folyamat_leiras,
      prioritasi_folyamat, mikorra, keret, dontes, megjegyzes,
      gdprConsent, marketingConsent, honeypot,
      formOpenTime, sourcePage, submissionId,
      utmSource, utmMedium, utmCampaign, utmContent, utmTerm,
      fbclid, fbp, fbc, first_landing_url, submission_url, first_visit_timestamp, cookieConsentTimestamp,
    } = body;

    // Honeypot - silently succeed for bots
    if (honeypot) return Response.json({ success: true });

    // Sanitize all inputs
    const d = {
      nev: sanitize(nev),
      cegnev: sanitize(cegnev),
      email: sanitize(email).toLowerCase(),
      telefon: sanitize(telefon),
      weboldal: sanitize(weboldal),
      terulet: sanitize(terulet),
      letszam: sanitize(letszam),
      szerep: sanitize(szerep),
      digitalis_erettseg: sanitize(digitalis_erettseg),
      ismetlodoFeladatok: sanitizeArray(ismetlodoFeladatok),
      legnagyobb_problema: sanitize(legnagyobb_problema, 10000),
      heti_ido: sanitize(heti_ido),
      legfontosabb_eredmeny: sanitizeArray(legfontosabb_eredmeny),
      jelenlegiRendszerek: sanitizeArray(jelenlegiRendszerek),
      osszekotni: sanitize(osszekotni, 10000),
      surgosseg: sanitize(surgosseg),
      egyszeri_keret: sanitize(egyszeri_keret),
      havi_keret: sanitize(havi_keret),
      megkozelites: sanitize(megkozelites),
      cel: sanitize(cel),
      folyamatok: sanitizeArray(folyamatok),
      gyakorisag: sanitize(gyakorisag),
      emberek: sanitize(emberek),
      rendszerek: sanitizeArray(rendszerek),
      folyamat_leiras: sanitize(folyamat_leiras, 10000),
      prioritasi_folyamat: sanitize(prioritasi_folyamat),
      mikorra: sanitize(mikorra),
      keret: sanitize(keret),
      dontes: sanitize(dontes),
      megjegyzes: sanitize(megjegyzes),
      marketingConsent: !!marketingConsent,
    };

    // Validation - telefon opcionális, terulet opcionális az új kérdőívben
    if (!d.nev) return Response.json({ error: 'A név megadása kötelező.' }, { status: 400 });
    if (!d.cegnev) return Response.json({ error: 'A cégnév megadása kötelező.' }, { status: 400 });
    if (!d.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return Response.json({ error: 'Érvényes e-mail cím szükséges.' }, { status: 400 });
    if (!gdprConsent) return Response.json({ error: 'Az adatkezelési tájékoztató elfogadása kötelező.' }, { status: 400 });

    // Fill time check - flag suspiciously fast submissions
    const fillTime = formOpenTime ? Date.now() - formOpenTime : null;
    const isSuspicious = fillTime !== null && fillTime < MIN_FILL_TIME_MS;
    if (isSuspicious) console.warn('Suspicious fill time:', fillTime, 'ms from IP:', ip);

    const score = computeLeadScore(d);
    console.log('AI Audit form from:', d.email, '| ceg:', d.cegnev, '| lead:', score, '| suspicious:', isSuspicious);

    // 1. Save to Lead entity FIRST - this is the source of truth
    let leadId = null;
    try {
      const base44 = createClientFromRequest(req);
      const leadRecord = await base44.asServiceRole.entities.Lead.create({
        name: d.nev,
        email: d.email,
        phone: d.telefon,
        company: d.cegnev,
        website: d.weboldal,
        form_type: 'ai_audit',
        lead_data: JSON.stringify({ ...d, submissionId, fbclid, fbp, fbc, first_landing_url, submission_url, first_visit_timestamp, cookieConsentTimestamp }),
        lead_score: score,
        status: isSuspicious ? 'pending_review' : 'new',
        marketing_consent: d.marketingConsent,
        gdpr_consent: true,
        source_page: sourcePage || '/ai-automatizacio-felmero',
        ip_address: ip,
        user_agent: req.headers.get('user-agent') || '',
      });
      leadId = leadRecord?.id;
      console.log('Lead saved:', leadId);
    } catch (leadErr) {
      console.error('Lead save FAILED:', leadErr.message);
    }

    // 2. HubSpot sync (non-blocking)
    syncToHubSpot(d, score).catch(err => console.error('HubSpot sync failed:', err.message));

    // 3. Admin email - failure does NOT invalidate the saved lead
    try {
      await sendEmail({
        to: 'info@digitalistudaster.hu',
        subject: `Új ${score} lead - AI automatizáció - ${d.nev} – ${d.cegnev || 'egyéni'}`,
        html: buildAdminHtml(d, score),
        fromName: 'Digitális TudásTér',
      });
    } catch (err) {
      console.error('Admin email FAILED (lead already saved):', err.message);
    }

    // 4. Confirmation email (non-blocking)
    sendEmail({
      to: d.email,
      subject: 'Megérkezett az AI automatizációs felmérőd',
      html: buildConfirmHtml(d.nev),
      fromName: 'Bartos Balázs – Digitális TudásTér',
    }).then(r => console.log('Confirmation sent, id:', r?.id))
      .catch(err => console.error('Confirmation email failed (non-blocking):', err.message));

    return Response.json({ success: true, leadScore: score, leadId, submissionId });

  } catch (error) {
    console.error('sendAIAudit unhandled error:', error.message);
    return Response.json({ error: 'Szerverhiba. Kérlek, próbáld újra.' }, { status: 500 });
  }
});