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

const DRAFT_KEY = 'dtt_draft_webshop_kerdoiv_v2';
const GA4_NAME = 'Webshop felmérő';
const META_CONTENT_ID = 'webshop-kerdoiv';
const CANONICAL_URL = 'https://digitalistudaster.hu/webshop-kerdoiv';

const UJ_VAGY_MEGUJIT = ['Teljesen új webshop', 'Meglévő webshop fejlesztése', 'Még nem tudom'];
const TERMEK_TIPUS = ['Fizikai termék', 'Digitális termék', 'Szolgáltatás', 'Előfizetés', 'Többféle'];
const B2B_B2C = ['B2C (magánszemélyeknek)', 'B2B (cégeknek)', 'Mindkettő'];
const TERMEK_SZAM = ['1-20', '21-100', '101-500', '500 felett'];
const TERMEKVALTOZATOK = ['Igen', 'Nem', 'Még nem tudom'];
const TERMEK_ADATOK = ['Igen, minden megvan', 'Részben megvan', 'Még nincsenek', 'Segítség kell'];
const FUNKCIOK = ['Bankkártyás fizetés', 'Átutalás vagy utánvét', 'Szállítási szolgáltatók', 'Automatikus számlázás', 'Készletkezelés', 'ERP- vagy CRM-integráció', 'Kuponok és kedvezmények', 'B2B árak', 'Többnyelvűség', 'Piactér-integráció', 'Előfizetéses értékesítés', 'Egyéb', 'Még nem tudom'];
const RENDSZER = ['UNAS', 'Shoprenter', 'WooCommerce', 'Egyéb', 'Szakértői javaslatot kérek'];
const IGEN_NEM = ['Igen', 'Nem'];
const ARCULAT_ALLAPOT = ['Igen, minden megvan', 'Részben megvan', 'Nincs még', 'Segítség kell ebben is'];
const INDULAS = ['1 hónapon belül', '1-3 hónapon belül', '3-6 hónapon belül', 'Később', 'Még nincs konkrét időpont'];
const KERET = ['300 000 Ft alatt', '300 000-600 000 Ft', '600 000-1 000 000 Ft', '1 000 000-2 000 000 Ft', '2 000 000 Ft felett', 'Még nem tudom'];

const STEPS = [
  { id: 'tipus', title: 'Milyen webshopot szeretnél?', icon: '🛒' },
  { id: 'termekek', title: 'Termékek', icon: '📦' },
  { id: 'funkciok', title: 'Funkciók', icon: '⚙️' },
  { id: 'technikai', title: 'Technikai és arculati alapok', icon: '🎨' },
  { id: 'keret', title: 'Időzítés és keret', icon: '💰' },
  { id: 'kapcsolat', title: 'Kapcsolat', icon: '👤' },
];

const initialState = {
  uj_vagy_megujit: '', termek_tipus: '', b2b_b2c: '',
  termekek_szam: '', termekvaltozatok: '', termek_adatok: '', adatimport: '',
  funkciok: [],
  rendszer: '', van_webshop: '', webshop_url: '', van_logo: '', vannak_fotok: '', inspiracio_1: '', inspiracio_2: '', inspiracio_3: '',
  indulas: '', keret: '',
  nev: '', email: '', telefon: '', vallalkozas_neve: '', megjegyzes: '',
  gdprConsent: false, marketingConsent: false, honeypot: '',
};

export default function WebshopKerdoiv() {
  useQuestionnaireSEO({
    title: 'Webshop indító kérdőív és személyre szabott ajánlat | Digitális TudásTér',
    description: 'Válaszolj néhány kérdésre, és kérj személyre szabott platform-, funkció- és látványtervi javaslatot készülő vagy meglévő webshopodhoz.',
    canonicalUrl: CANONICAL_URL,
    ogImage: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/3e0693493_generated_image.png',
    ogImageAlt: 'Webshop indító kérdőív - Digitális TudásTér',
  });

  const { marketing } = useCookieConsent();

  useEffect(() => {
    initTracking();
    if (marketing) {
      trackPageView('/webshop-kerdoiv');
      trackViewContent(META_CONTENT_ID, 'Webshop indító kérdőív', 'Lead landing page');
    }
  }, [marketing]);

  const [step, setStep] = useState(0);
  const [v, setV] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState('idle');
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
      if (!vals.uj_vagy_megujit) errs.uj_vagy_megujit = 'Kérlek, válassz egyet.';
      if (!vals.termek_tipus) errs.termek_tipus = 'Kérlek, válassz egyet.';
    }
    if (step === 1) {
      if (!vals.termekek_szam) errs.termekek_szam = 'Kérlek, válassz egyet.';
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
      leadType: 'webshop_ajanlatkeres',
      formType: 'Webshop felmérő',
      serviceName: 'Webshop készítés',
      sourcePage: window.location.pathname,
      firstName: (v.nev || '').split(' ').slice(1).join(' ') || v.nev || '',
      lastName: (v.nev || '').split(' ')[0] || '',
      phone: v.telefon || '',
      email: v.email,
      interest: 'Webshop készítés',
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
        trackGA4('generate_lead', { form_name: 'webshop_kerdoiv', lead_type: 'webshop' });
        trackLead(subId, 'webshop', 'Webshop indító kérdőív');
        setSubmitState('success');
      } else {
        trackGA4('questionnaire_submit_error', { questionnaire_name: GA4_NAME });
        setSubmitState('error');
      }
    } catch (err) {
      console.error('Webshop kérdőív küldési hiba:', err);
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
        backLink="/webshop-keszites"
        backLabel="Vissza a webshop oldalra"
      />
    );
  }

  const isLast = step === STEPS.length - 1;

  return (
    <div className="min-h-screen bg-warm-pearl pb-16">
      <QuestionnaireHero
        category="Webshop-tervezés drága kerülők nélkül"
        title="Tervezzünk olyan webshopot, amelyet használni és kezelni is tudsz"
        intro="A válaszaid alapján 2 munkanapon belül személyre szabott platform-, funkció- és látványtervi javaslatot, valamint árajánlatot kapsz."
        ctaLabel="Elindítom a webshop-tervezést"
        trustLine="7-9 perc · Kötelezettségmentes · UNAS, Shoprenter vagy WooCommerce"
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

              {/* STEP 0: Milyen webshopot szeretnél? */}
              {step === 0 && (
                <>
                  <div className="space-y-2">
                    <FieldLabel required>Új webshop vagy meglévő webshop fejlesztése?</FieldLabel>
                    <RadioGroup options={UJ_VAGY_MEGUJIT} value={v.uj_vagy_megujit} onChange={val => set('uj_vagy_megujit', val)} name="uj_vagy_megujit" />
                    <ErrorMsg msg={errors.uj_vagy_megujit} />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel required>Mit értékesítesz?</FieldLabel>
                    <RadioGroup options={TERMEK_TIPUS} value={v.termek_tipus} onChange={val => set('termek_tipus', val)} name="termek_tipus" />
                    <ErrorMsg msg={errors.termek_tipus} />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel>B2C, B2B vagy mindkettő?</FieldLabel>
                    <RadioGroup options={B2B_B2C} value={v.b2b_b2c} onChange={val => set('b2b_b2c', val)} name="b2b_b2c" />
                  </div>
                </>
              )}

              {/* STEP 1: Termékek */}
              {step === 1 && (
                <>
                  <div className="space-y-2">
                    <FieldLabel required>Hány termékkel indulsz?</FieldLabel>
                    <RadioGroup options={TERMEK_SZAM} value={v.termekek_szam} onChange={val => set('termekek_szam', val)} name="termekek_szam" />
                    <ErrorMsg msg={errors.termekek_szam} />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel>Vannak termékváltozatok, például méret vagy szín?</FieldLabel>
                    <RadioGroup options={TERMEKVALTOZATOK} value={v.termekvaltozatok} onChange={val => set('termekvaltozatok', val)} name="termekvaltozatok" />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel>Megvannak már a termékadatok, képek és árak?</FieldLabel>
                    <RadioGroup options={TERMEK_ADATOK} value={v.termek_adatok} onChange={val => set('termek_adatok', val)} name="termek_adatok" />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel>Szükség van adatimportálásra vagy termékfeedre?</FieldLabel>
                    <RadioGroup options={IGEN_NEM} value={v.adatimport} onChange={val => set('adatimport', val)} name="adatimport" />
                  </div>
                </>
              )}

              {/* STEP 2: Funkciók */}
              {step === 2 && (
                <div className="space-y-2">
                  <FieldLabel>Milyen funkciókra lesz szükséged? <span className="text-xs font-normal text-muted-foreground">(több is választható)</span></FieldLabel>
                  <CheckboxGroup options={FUNKCIOK} values={v.funkciok} onChange={val => set('funkciok', val)} allowOther columns={2} name="funkciok" />
                </div>
              )}

              {/* STEP 3: Technikai és arculati alapok */}
              {step === 3 && (
                <>
                  <div className="space-y-2">
                    <FieldLabel>Van preferált rendszered?</FieldLabel>
                    <RadioGroup options={RENDSZER} value={v.rendszer} onChange={val => set('rendszer', val)} allowOther name="rendszer" />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel>Van jelenlegi webshopod?</FieldLabel>
                    <RadioGroup options={IGEN_NEM} value={v.van_webshop} onChange={val => set('van_webshop', val)} name="van_webshop" />
                  </div>
                  {v.van_webshop === 'Igen' && (
                    <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="space-y-1.5">
                      <FieldLabel optional>Mi a jelenlegi webshopod címe?</FieldLabel>
                      <input type="url" value={v.webshop_url} onChange={e => set('webshop_url', e.target.value)} placeholder="pl. www.regiwebshop.hu" className={inputCls(false)} />
                    </motion.div>
                  )}
                  <div className="space-y-2">
                    <FieldLabel>Van logód és arculatod?</FieldLabel>
                    <RadioGroup options={ARCULAT_ALLAPOT} value={v.van_logo} onChange={val => set('van_logo', val)} name="van_logo" />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel>Rendelkezésre állnak a termékfotók és leírások?</FieldLabel>
                    <RadioGroup options={ARCULAT_ALLAPOT} value={v.vannak_fotok} onChange={val => set('vannak_fotok', val)} name="vannak_fotok" />
                  </div>
                  <div className="space-y-1.5">
                    <FieldLabel optional>Adj meg legfeljebb 3 inspiráló webshopot</FieldLabel>
                    <input type="url" value={v.inspiracio_1} onChange={e => set('inspiracio_1', e.target.value)} placeholder="1. pl. www.peldawebshop.hu" className={inputCls(false)} />
                    <input type="url" value={v.inspiracio_2} onChange={e => set('inspiracio_2', e.target.value)} placeholder="2. pl. www.masikwebshop.hu" className={inputCls(false)} />
                    <input type="url" value={v.inspiracio_3} onChange={e => set('inspiracio_3', e.target.value)} placeholder="3. pl. www.harmadikwebshop.hu" className={inputCls(false)} />
                  </div>
                </>
              )}

              {/* STEP 4: Időzítés és keret */}
              {step === 4 && (
                <>
                  <div className="space-y-2">
                    <FieldLabel>Mikorra szeretnéd elindítani?</FieldLabel>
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
                    <input id="vallalkozas" name="company" type="text" autoComplete="organization" value={v.vallalkozas_neve} onChange={e => set('vallalkozas_neve', e.target.value)} placeholder="pl. Anna Ékszer Stúdió" className={inputCls(false)} />
                  </div>
                  <div className="space-y-1.5">
                    <FieldLabel optional>Egyéb megjegyzés</FieldLabel>
                    <textarea rows={2} value={v.megjegyzes} onChange={e => set('megjegyzes', e.target.value)} placeholder="Bármilyen gondolat, kérdés, elvárás..." className={textareaCls(false)} />
                  </div>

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
            backLink="/webshop-keszites"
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
    '=== WEBSHOP FELMÉRŐ ===',
    '',
    '--- MILYEN WEBSHOPOT SZERETNÉL? ---',
    v.uj_vagy_megujit && `Új vagy meglévő: ${v.uj_vagy_megujit}`,
    v.termek_tipus && `Terméktípus: ${v.termek_tipus}`,
    v.b2b_b2c && `B2B/B2C: ${v.b2b_b2c}`,
    '',
    '--- TERMÉKEK ---',
    v.termekek_szam && `Termékek száma: ${v.termekek_szam}`,
    v.termekvaltozatok && `Termékváltozatok: ${v.termekvaltozatok}`,
    v.termek_adatok && `Termékadatok: ${v.termek_adatok}`,
    v.adatimport && `Adatimport: ${v.adatimport}`,
    '',
    '--- FUNKCIÓK ---',
    v.funkciok?.length > 0 && `Funkciók: ${v.funkciok.join(', ')}`,
    '',
    '--- TECHNIKAI ÉS ARCULATI ---',
    v.rendszer && `Preferált rendszer: ${v.rendszer}`,
    v.van_webshop && `Van webshop: ${v.van_webshop}`,
    v.webshop_url && `Jelenlegi webshop: ${v.webshop_url}`,
    v.van_logo && `Logó/arculat: ${v.van_logo}`,
    v.vannak_fotok && `Termékfotók: ${v.vannak_fotok}`,
    v.inspiracio_1 && `Inspiráció 1: ${v.inspiracio_1}`,
    v.inspiracio_2 && `Inspiráció 2: ${v.inspiracio_2}`,
    v.inspiracio_3 && `Inspiráció 3: ${v.inspiracio_3}`,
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