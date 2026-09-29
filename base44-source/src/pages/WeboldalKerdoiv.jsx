import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { saveDraft, loadDraft, clearDraft, trackGA4, nowTimestamp } from '../lib/questionnaireUtils';
import { initTracking, getTrackingData } from '../lib/utmTracking';
import { trackPageView, trackViewContent, trackLead } from '../lib/metaPixel';
import { useCookieConsent } from '../lib/useCookieConsent';
import { useQuestionnaireSEO } from '../lib/useQuestionnaireSEO';
import QuestionnaireHero from '../components/questionnaire/QuestionnaireHero';
import QuestionnaireProgress from '../components/questionnaire/QuestionnaireProgress';
import QuestionnaireNav from '../components/questionnaire/QuestionnaireNav';
import ThankYouPage from '../components/questionnaire/ThankYouPage';
import { RadioGroup, CheckboxGroup, FieldLabel, ErrorMsg, Hint, inputCls, textareaCls } from '../components/questionnaire/FormFields';
import { useQuestionnaireScroll } from '../lib/questionnaireScroll';

const DRAFT_KEY = 'dtt_draft_weboldal_kerdoiv_v2';
const GA4_NAME = 'Weboldal felmérő';
const META_CONTENT_ID = 'weboldal-latvanyterves-arajanlat';
const CANONICAL_URL = 'https://digitalistudaster.hu/latvanyterves-arajanlat';

const CEL_UJ_VAGY_MEGUJIT = ['Teljesen új weboldal', 'Meglévő weboldal újratervezése', 'Még nem tudom'];
const FO_FELADAT = ['Érdeklődők és ajánlatkérések szerzése', 'Időpontfoglalás', 'Bizalomépítés és bemutatkozás', 'Szolgáltatások értékesítése', 'Információátadás', 'Egyéb'];
const OLDAL_MERET = ['Egyoldalas bemutatkozó oldal', '3-5 aloldal', '6-10 aloldal', '10-nél több aloldal', 'Még nem tudom'];
const FUNKCIOK = ['Kapcsolati vagy ajánlatkérő űrlap', 'Időpontfoglalás', 'Blog vagy Tudástár', 'Többnyelvűség', 'Fizetési lehetőség', 'Tagsági vagy zárt tartalom', 'Hírlevél vagy CRM-integráció', 'Egyéb', 'Még nem tudom'];
const IGEN_NEM_TUDOM = ['Igen', 'Nem', 'Még nem tudom'];
const ARCULAT_ALLAPOT = ['Igen, minden megvan', 'Részben megvan', 'Nincs még', 'Segítség kell ebben is'];
const INDULAS = ['1 hónapon belül', '1-3 hónapon belül', '3-6 hónapon belül', 'Később', 'Még nincs konkrét időpont'];
const KERET = ['200 000 Ft alatt', '200 000-400 000 Ft', '400 000-700 000 Ft', '700 000-1 200 000 Ft', '1 200 000 Ft felett', 'Még nem tudom'];

const STEPS = [
  { id: 'cel', title: 'Mit szeretnél elérni?', icon: '🎯' },
  { id: 'vallalkozas', title: 'A vállalkozásod', icon: '🏢' },
  { id: 'funkciok', title: 'Oldalak és funkciók', icon: '⚙️' },
  { id: 'tartalom', title: 'Tartalom és megjelenés', icon: '🎨' },
  { id: 'keret', title: 'Időzítés és keret', icon: '💰' },
  { id: 'kapcsolat', title: 'Kapcsolat', icon: '👤' },
];

const initialState = {
  cel_uj_vagy_megujit: '', fo_feladat: '',
  fo_tevekenyseg: '', celcsoport: '', ertekesites_bemutatas: '', van_weboldal: '', weboldal_url: '',
  oldal_meret: '', funkciok: [],
  van_logo_arculat: '', vannak_szovegek: '', vannak_fotok: '',
  inspiracio_1: '', inspiracio_2: '', inspiracio_3: '', inspiracio_mi_tetszik: '',
  indulas: '', keret: '',
  nev: '', email: '', telefon: '', vallalkozas_neve: '', megjegyzes: '',
  gdprConsent: false, marketingConsent: false, honeypot: '',
};

export default function WeboldalKerdoiv() {
  // SEO
  useQuestionnaireSEO({
    title: 'Látványterves weboldal-ajánlat vállalkozásoknak | Digitális TudásTér',
    description: 'Töltsd ki a rövid weboldal-felmérőt, és kérj személyre szabott látványtervi javaslatot, szakmai irányt és árajánlatot vállalkozásodnak.',
    canonicalUrl: CANONICAL_URL,
    ogImage: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/d000b828d_generated_image.png',
    ogImageAlt: 'Weboldal látványterves ajánlat - Digitális TudásTér',
  });

  const { marketing } = useCookieConsent();

  // Meta Pixel
  useEffect(() => {
    initTracking();
    if (marketing) {
      trackPageView('/latvanyterves-arajanlat');
      trackViewContent(META_CONTENT_ID, 'Weboldal látványterves ajánlat', 'Lead landing page');
    }
  }, [marketing]);

  const [step, setStep] = useState(0);
  const [v, setV] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState('idle');
  const [submissionId, setSubmissionId] = useState(null);
  const formOpenTimeRef = useRef(nowTimestamp());
  const submittingRef = useRef(false);
  const questionnaireRef = useRef(null);
  const { transitioningRef, scrollToFirstError } = useQuestionnaireScroll(questionnaireRef, step);

  useEffect(() => {
    trackGA4('questionnaire_view', { questionnaire_name: GA4_NAME });
    const draft = loadDraft(DRAFT_KEY);
    if (draft) setV(prev => ({ ...prev, ...draft }));
  }, []);

  useEffect(() => { saveDraft(DRAFT_KEY, v); }, [v]);

  const set = useCallback((key, val) => {
    setV(p => ({ ...p, [key]: val }));
    setErrors(e => ({ ...e, [key]: '' }));
  }, []);

  const scrollToQuestionnaire = useCallback(() => {
    if (questionnaireRef.current) {
      questionnaireRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => {
        const firstInput = questionnaireRef.current.querySelector('input, textarea, select');
        if (firstInput) firstInput.focus();
      }, 600);
    }
  }, []);

  const validateStep = (vals = v) => {
    const errs = {};
    if (step === 0) {
      if (!vals.cel_uj_vagy_megujit) errs.cel_uj_vagy_megujit = 'Kérlek, válassz egyet.';
      if (!vals.fo_feladat) errs.fo_feladat = 'Kérlek, válassz egyet.';
    }
    if (step === 1) {
      if (!vals.fo_tevekenyseg.trim()) errs.fo_tevekenyseg = 'Ez a mező kötelező.';
    }
    if (step === 5) {
      if (!vals.nev.trim()) errs.nev = 'Kérlek, add meg a nevedet.';
      if (!vals.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(vals.email.trim())) errs.email = 'Érvényes e-mail cím szükséges.';
      if (!vals.gdprConsent) errs.gdprConsent = 'Az adatkezelési tájékoztató elfogadása kötelező.';
    }
    return errs;
  };

  const handleNext = () => {
    if (transitioningRef.current) return;
    const errs = validateStep(v);
    if (Object.keys(errs).length > 0) { setErrors(errs); scrollToFirstError(errs); return; }
    setErrors({});
    transitioningRef.current = true;
    if (step === 0) trackGA4('questionnaire_start', { questionnaire_name: GA4_NAME });
    if (step < STEPS.length - 1) {
      trackGA4('questionnaire_step_completed', { questionnaire_name: GA4_NAME, step_number: step + 1 });
      setStep(s => s + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setSubmitState('loading');

    const subId = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID() : `sub_${Date.now()}`;
    const tracking = getTrackingData();

    const payload = {
      ...v,
      submissionId: subId,
      leadType: 'weboldal_ajanlatkeres',
      formType: 'Weboldal felmérő',
      serviceName: 'Weboldal készítés',
      sourcePage: window.location.pathname,
      firstName: (v.nev || '').split(' ').slice(1).join(' ') || v.nev || '',
      lastName: (v.nev || '').split(' ')[0] || '',
      phone: v.telefon || '',
      email: v.email,
      interest: 'Weboldal készítés',
      message: buildSummary(v),
      website: v.honeypot,
      gdprConsent: v.gdprConsent,
      marketingConsent: v.marketingConsent,
      referrer: document.referrer,
      userAgent: navigator.userAgent,
      formOpenTime: formOpenTimeRef.current,
      ...tracking,
      marketingConsentState: v.marketingConsent,
      cookieConsentTimestamp: tracking.first_visit_timestamp,
    };

    try {
      const res = await base44.functions.invoke('sendConsultationRequest', payload);
      if (res.data?.success) {
        clearDraft(DRAFT_KEY);
        trackGA4('generate_lead', { form_name: 'weboldal_ajanlat', lead_type: 'weboldal' });
        trackLead(subId, 'weboldal', 'Weboldal látványterves ajánlat');
        setSubmissionId(subId);
        setSubmitState('success');
      } else {
        trackGA4('questionnaire_submit_error', { questionnaire_name: GA4_NAME });
        setSubmitState('error');
      }
    } catch (err) {
      console.error('Weboldal kérdőív küldési hiba:', err);
      trackGA4('questionnaire_submit_error', { questionnaire_name: GA4_NAME });
      setSubmitState('error');
    } finally {
      submittingRef.current = false;
    }
  };

  if (submitState === 'success') {
    return (
      <ThankYouPage
        email={v.email}
        title="Megérkezett a felmérésed"
        text="Átnézem a válaszaidat, és legfeljebb 2 munkanapon belül jelentkezem a következő lépéssel. Addig nincs további teendőd."
        backLink="/weboldal-keszites"
        backLabel="Vissza a weboldal oldalra"
      />
    );
  }

  const isLast = step === STEPS.length - 1;

  return (
    <div className="min-h-screen bg-warm-pearl pb-16">
      <QuestionnaireHero
        category="Ingyenes, kötelezettségmentes előkészítés"
        title="Lásd előre, milyen weboldal működne a vállalkozásodnak"
        intro="Válaszolj néhány kérdésre, és 2 munkanapon belül személyre szabott szakmai irányt, látványtervi javaslatot és érthető árajánlatot kapsz."
        ctaLabel="Elindítom a weboldal-tervezést"
        trustLine="5-7 perc · Nincs kötelezettség · Nem kell technikai nyelven fogalmaznod"
        onCTAClick={scrollToQuestionnaire}
      />

      <div ref={questionnaireRef} className="max-w-2xl mx-auto px-4 pt-6 scroll-mt-20">
        {/* Honeypot */}
        <div style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, overflow: 'hidden' }} aria-hidden="true">
          <input type="text" name="company_url" value={v.honeypot} onChange={e => set('honeypot', e.target.value)} tabIndex={-1} autoComplete="off" />
        </div>

        <QuestionnaireProgress steps={STEPS} currentStep={step} />

        <form onSubmit={e => { e.preventDefault(); handleNext(); }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-3xl border border-soft-border p-5 sm:p-6 md:p-8 space-y-4 mb-4"
            >
              <h2 className="text-lg sm:text-xl font-black text-graphite">{STEPS[step].title}</h2>

              {/* STEP 0: Mit szeretnél elérni? */}
              {step === 0 && (
                <>
                  <div className="space-y-2">
                    <FieldLabel required>Új weboldalt szeretnél, vagy a jelenlegit újítanád meg?</FieldLabel>
                    <RadioGroup options={CEL_UJ_VAGY_MEGUJIT} value={v.cel_uj_vagy_megujit} onChange={val => set('cel_uj_vagy_megujit', val)} name="cel_uj_vagy_megujit" />
                    <ErrorMsg msg={errors.cel_uj_vagy_megujit} />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel required>Mi lenne a weboldal legfontosabb feladata?</FieldLabel>
                    <RadioGroup options={FO_FELADAT} value={v.fo_feladat} onChange={val => set('fo_feladat', val)} allowOther name="fo_feladat" />
                    <ErrorMsg msg={errors.fo_feladat} />
                  </div>
                </>
              )}

              {/* STEP 1: A vállalkozásod */}
              {step === 1 && (
                <>
                  <div className="space-y-1.5">
                    <FieldLabel required>Mivel foglalkozik a vállalkozásod?</FieldLabel>
                    <textarea rows={2} value={v.fo_tevekenyseg} onChange={e => set('fo_tevekenyseg', e.target.value)} placeholder="pl. életvezetési coaching egyéni vállalkozóknak..." className={textareaCls(errors.fo_tevekenyseg)} />
                    <Hint>Példa: kézműves ékszerkészítés, adótanácsadás, pszichoterápia, vendéglátás...</Hint>
                    <ErrorMsg msg={errors.fo_tevekenyseg} />
                  </div>
                  <div className="space-y-1.5">
                    <FieldLabel optional>Kiknek szól az ajánlatod?</FieldLabel>
                    <textarea rows={2} value={v.celcsoport} onChange={e => set('celcsoport', e.target.value)} placeholder="pl. 30-50 éves nők, kisvállalkozók, karrierváltók..." className={textareaCls(false)} />
                  </div>
                  <div className="space-y-1.5">
                    <FieldLabel optional>Mit szeretnél elsősorban értékesíteni vagy bemutatni?</FieldLabel>
                    <textarea rows={2} value={v.ertekesites_bemutatas} onChange={e => set('ertekesites_bemutatas', e.target.value)} placeholder="pl. szolgáltatások, termékek, tanfolyamok, konzultációk..." className={textareaCls(false)} />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel>Van jelenlegi weboldalad?</FieldLabel>
                    <RadioGroup options={IGEN_NEM_TUDOM} value={v.van_weboldal} onChange={val => set('van_weboldal', val)} name="van_weboldal" />
                  </div>
                  {v.van_weboldal === 'Igen' && (
                    <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="space-y-1.5">
                      <FieldLabel optional>Mi a jelenlegi weboldalad címe?</FieldLabel>
                      <input type="url" value={v.weboldal_url} onChange={e => set('weboldal_url', e.target.value)} placeholder="pl. www.kovacsanna.hu" className={inputCls(false)} />
                    </motion.div>
                  )}
                </>
              )}

              {/* STEP 2: Oldalak és funkciók */}
              {step === 2 && (
                <>
                  <div className="space-y-2">
                    <FieldLabel>Körülbelül mekkora weboldalra van szükséged?</FieldLabel>
                    <RadioGroup options={OLDAL_MERET} value={v.oldal_meret} onChange={val => set('oldal_meret', val)} name="oldal_meret" />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel>Milyen funkciókra lehet szükséged? <span className="text-xs font-normal text-muted-foreground">(több is választható)</span></FieldLabel>
                    <CheckboxGroup options={FUNKCIOK} values={v.funkciok} onChange={val => set('funkciok', val)} allowOther columns={2} name="funkciok" />
                  </div>
                </>
              )}

              {/* STEP 3: Tartalom és megjelenés */}
              {step === 3 && (
                <>
                  <div className="space-y-2">
                    <FieldLabel>Van már logód és arculatod?</FieldLabel>
                    <RadioGroup options={ARCULAT_ALLAPOT} value={v.van_logo_arculat} onChange={val => set('van_logo_arculat', val)} name="van_logo_arculat" />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel>Rendelkezésre állnak a weboldal szövegei?</FieldLabel>
                    <RadioGroup options={ARCULAT_ALLAPOT} value={v.vannak_szovegek} onChange={val => set('vannak_szovegek', val)} name="vannak_szovegek" />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel>Vannak használható fotóid?</FieldLabel>
                    <RadioGroup options={ARCULAT_ALLAPOT} value={v.vannak_fotok} onChange={val => set('vannak_fotok', val)} name="vannak_fotok" />
                  </div>
                  <div className="space-y-1.5">
                    <FieldLabel optional>Adj meg legfeljebb 3 inspiráló weboldalt</FieldLabel>
                    <input type="url" value={v.inspiracio_1} onChange={e => set('inspiracio_1', e.target.value)} placeholder="1. pl. www.pelda.hu" className={inputCls(false)} />
                    <input type="url" value={v.inspiracio_2} onChange={e => set('inspiracio_2', e.target.value)} placeholder="2. pl. www.masikpelda.hu" className={inputCls(false)} />
                    <input type="url" value={v.inspiracio_3} onChange={e => set('inspiracio_3', e.target.value)} placeholder="3. pl. www.harmadikpelda.hu" className={inputCls(false)} />
                  </div>
                  <div className="space-y-1.5">
                    <FieldLabel optional>Mi tetszik ezekben az oldalakban?</FieldLabel>
                    <textarea rows={2} value={v.inspiracio_mi_tetszik} onChange={e => set('inspiracio_mi_tetszik', e.target.value)} placeholder="pl. a letisztult dizájn, a színvilág, a gombok stílusa, az elrendezés..." className={textareaCls(false)} />
                    <Hint>Példa: tetszik a letisztult menü, a prémium érzet, a nagy CTA gombok...</Hint>
                  </div>
                </>
              )}

              {/* STEP 4: Időzítés és keret */}
              {step === 4 && (
                <>
                  <div className="space-y-2">
                    <FieldLabel>Mikorra szeretnéd elindítani a weboldalt?</FieldLabel>
                    <RadioGroup options={INDULAS} value={v.indulas} onChange={val => set('indulas', val)} name="indulas" />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel>Mekkora kerettel tervezel?</FieldLabel>
                    <RadioGroup options={KERET} value={v.keret} onChange={val => set('keret', val)} name="keret" />
                  </div>
                </>
              )}

              {/* STEP 5: Kapcsolat */}
              {step === 5 && (
                <>
                  <div className="space-y-1.5">
                    <FieldLabel required>Teljes név</FieldLabel>
                    <input id="nev" name="name" type="text" autoComplete="name" value={v.nev} onChange={e => set('nev', e.target.value)} placeholder="pl. Kovács Anna" className={inputCls(errors.nev)} />
                    <ErrorMsg msg={errors.nev} />
                  </div>
                  <div className="space-y-1.5">
                    <FieldLabel required>E-mail cím</FieldLabel>
                    <input id="email" name="email" type="email" autoComplete="email" inputMode="email" value={v.email} onChange={e => set('email', e.target.value)} placeholder="pl. anna@gmail.com" className={inputCls(errors.email)} />
                    <ErrorMsg msg={errors.email} />
                  </div>
                  <div className="space-y-1.5">
                    <FieldLabel optional>Telefonszám</FieldLabel>
                    <input id="telefon" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={v.telefon} onChange={e => set('telefon', e.target.value)} placeholder="+36 30 123 4567" className={inputCls(false)} />
                  </div>
                  <div className="space-y-1.5">
                    <FieldLabel optional>Vállalkozás neve</FieldLabel>
                    <input id="vallalkozas" name="company" type="text" autoComplete="organization" value={v.vallalkozas_neve} onChange={e => set('vallalkozas_neve', e.target.value)} placeholder="pl. Kovács Anna Coaching" className={inputCls(false)} />
                  </div>
                  <div className="space-y-1.5">
                    <FieldLabel optional>Egyéb megjegyzés</FieldLabel>
                    <textarea rows={2} value={v.megjegyzes} onChange={e => set('megjegyzes', e.target.value)} placeholder="Bármilyen gondolat, kérdés, elvárás..." className={textareaCls(false)} />
                  </div>

                  {/* Hozzájárulások */}
                  <div className="pt-2 space-y-3">
                    <label className={`flex items-start gap-3 cursor-pointer ${errors.gdprConsent ? 'text-red-500' : ''}`}>
                      <input type="checkbox" checked={v.gdprConsent} onChange={e => set('gdprConsent', e.target.checked)} className="mt-0.5 w-4 h-4 shrink-0" style={{ accentColor: '#FF7A1A' }} />
                      <span className="text-xs text-muted-foreground leading-relaxed">
                        Elolvastam és elfogadom az{' '}
                        <Link to="/adatkezeles" target="_blank" rel="noopener noreferrer" className="text-pulse-orange underline hover:no-underline">Adatkezelési tájékoztatót</Link>
                        . <span className="text-red-500">*</span>
                      </span>
                    </label>
                    <ErrorMsg msg={errors.gdprConsent} />
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input type="checkbox" checked={v.marketingConsent} onChange={e => set('marketingConsent', e.target.checked)} className="mt-0.5 w-4 h-4 shrink-0" style={{ accentColor: '#FF7A1A' }} />
                      <span className="text-xs text-muted-foreground leading-relaxed">
                        Szeretnék időnként hasznos digitális tippeket és ajánlatokat kapni. (Opcionális, bármikor visszavonható.)
                      </span>
                    </label>
                  </div>

                  {submitState === 'error' && (
                    <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      Hiba történt a beküldés során. Kérjük, próbáld újra, vagy írj az info@digitalistudaster.hu címre.
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </AnimatePresence>

          <QuestionnaireNav
            step={step}
            totalSteps={STEPS.length}
            onBack={() => { if (transitioningRef.current) return; transitioningRef.current = true; setStep(s => s - 1); }}
            onNext={handleNext}
            isSubmitting={submitState === 'loading'}
            isLast={isLast}
            submitLabel="Elküldöm a felmérést"
            backLink="/weboldal-keszites"
            backLinkLabel="Vissza"
          />
        </form>

        <p className="text-xs text-center text-muted-foreground mt-4">
          A beküldés nem jár kötelezettséggel — csak a pontos ajánlathoz szükséges.
        </p>
      </div>
    </div>
  );
}

function buildSummary(v) {
  const lines = [
    '=== WEBOLDAL FELMÉRŐ ===',
    '',
    '--- MIT SZERETNÉL ELÉRNI? ---',
    v.cel_uj_vagy_megujit && `Cél: ${v.cel_uj_vagy_megujit}`,
    v.fo_feladat && `Fő feladat: ${v.fo_feladat}`,
    '',
    '--- VÁLLALKOZÁS ---',
    v.fo_tevekenyseg && `Fő tevékenység: ${v.fo_tevekenyseg}`,
    v.celcsoport && `Célcsoport: ${v.celcsoport}`,
    v.ertekesites_bemutatas && `Értékesítés/bemutatás: ${v.ertekesites_bemutatas}`,
    v.van_weboldal && `Van weboldal: ${v.van_weboldal}`,
    v.weboldal_url && `Jelenlegi weboldal: ${v.weboldal_url}`,
    '',
    '--- OLDALAK ÉS FUNKCIÓK ---',
    v.oldal_meret && `Oldal méret: ${v.oldal_meret}`,
    v.funkciok?.length > 0 && `Funkciók: ${v.funkciok.join(', ')}`,
    '',
    '--- TARTALOM ÉS MEGJELENÉS ---',
    v.van_logo_arculat && `Logó/arculat: ${v.van_logo_arculat}`,
    v.vannak_szovegek && `Szövegek: ${v.vannak_szovegek}`,
    v.vannak_fotok && `Fotók: ${v.vannak_fotok}`,
    v.inspiracio_1 && `Inspiráció 1: ${v.inspiracio_1}`,
    v.inspiracio_2 && `Inspiráció 2: ${v.inspiracio_2}`,
    v.inspiracio_3 && `Inspiráció 3: ${v.inspiracio_3}`,
    v.inspiracio_mi_tetszik && `Mi tetszik: ${v.inspiracio_mi_tetszik}`,
    '',
    '--- IDŐZÍTÉS ÉS KERET ---',
    v.indulas && `Indulás: ${v.indulas}`,
    v.keret && `Keret: ${v.keret}`,
    '',
    '--- KAPCSOLAT ---',
    v.nev && `Név: ${v.nev}`,
    v.email && `E-mail: ${v.email}`,
    v.telefon && `Telefon: ${v.telefon}`,
    v.vallalkozas_neve && `Vállalkozás: ${v.vallalkozas_neve}`,
    v.megjegyzes && `Megjegyzés: ${v.megjegyzes}`,
    v.marketingConsent ? 'Marketing hozzájárulás: Igen' : 'Marketing hozzájárulás: Nem',
  ].filter(Boolean);
  return lines.join('\n');
}