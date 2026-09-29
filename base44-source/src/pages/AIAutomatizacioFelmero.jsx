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

const DRAFT_KEY = 'dtt_draft_ai_felmero_v2';
const GA4_NAME = 'AI automatizációs felmérő';
const META_CONTENT_ID = 'ai-automatizacio-felmero';
const CANONICAL_URL = 'https://digitalistudaster.hu/ai-automatizacio-felmero';

const CEL = ['Időmegtakarítás', 'Költségcsökkentés', 'Kevesebb hiba', 'Gyorsabb ügyfélkiszolgálás', 'Több értékesítés', 'Jobb átláthatóság', 'Egyéb'];
const FOLYAMATOK = ['E-mailek kezelése', 'Ajánlatok készítése', 'Adminisztráció és adatrögzítés', 'Időpontok és emlékeztetők', 'Számlázás előkészítése', 'CRM és ügyfélkezelés', 'Tartalomkészítés', 'Webshopos rendelések kezelése', 'Kimutatások és jelentések', 'Dokumentumok feldolgozása', 'Egyéb'];
const HETI_IDO = ['1-3 óra', '4-10 óra', '11-20 óra', '20 óránál több', 'Nem tudom megbecsülni'];
const GYAKORISAG = ['Naponta többször', 'Naponta', 'Hetente többször', 'Hetente', 'Havonta néhányszor'];
const EMBEREK = ['Csak én', '2-3 fő', '4-10 fő', 'Több mint 10 fő'];
const RENDSZEREK = ['E-mail', 'Google Workspace', 'Microsoft 365', 'Excel vagy Google Táblázatok', 'CRM', 'Webshop', 'Számlázóprogram', 'Időpontfoglaló', 'Egyéb'];
const MIKORRA = ['1 hónapon belül', '1-3 hónapon belül', '3-6 hónapon belül', 'Később', 'Még nincs konkrét időpont'];
const KERET = ['100 000 Ft alatt', '100 000-300 000 Ft', '300 000-700 000 Ft', '700 000-1 500 000 Ft', '1 500 000 Ft felett', 'Még nem tudom'];
const DONTES = ['Igen, én döntök', 'Másokkal közösen döntünk', 'Információt gyűjtök'];

const STEPS = [
  { id: 'cel', title: 'Mit szeretnél javítani?', icon: '🎯' },
  { id: 'folyamatok', title: 'Ismétlődő folyamatok', icon: '🔄' },
  { id: 'ido', title: 'Ráfordított idő', icon: '⏱️' },
  { id: 'eszkozok', title: 'Jelenlegi eszközök', icon: '🔌' },
  { id: 'keret', title: 'Prioritás és keret', icon: '💰' },
  { id: 'kapcsolat', title: 'Kapcsolat', icon: '👤' },
];

const initialState = {
  cel: '', folyamatok: [],
  heti_ido: '', gyakorisag: '', emberek: '',
  rendszerek: [], folyamat_leiras: '',
  prioritasi_folyamat: '', mikorra: '', keret: '', dontes: '',
  nev: '', email: '', telefon: '', cegnev: '', weboldal: '', megjegyzes: '',
  gdprConsent: false, marketingConsent: false, honeypot: '',
};

export default function AIAutomatizacioFelmero() {
  useQuestionnaireSEO({
    title: 'AI automatizációs felmérő vállalkozásoknak | Digitális TudásTér',
    description: 'Derítsd ki, mely ismétlődő üzleti folyamataid automatizálhatók, és hol nyerhetnél vissza a legtöbb időt személyre szabott AI-megoldással.',
    canonicalUrl: CANONICAL_URL,
    ogImage: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/722e5f1f5_generated_image.png',
    ogImageAlt: 'AI automatizációs felmérő - Digitális TudásTér',
  });

  const { marketing } = useCookieConsent();

  useEffect(() => {
    initTracking();
    if (marketing) {
      trackPageView('/ai-automatizacio-felmero');
      trackViewContent(META_CONTENT_ID, 'AI automatizációs felmérő', 'Lead landing page');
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
      if (!vals.cel) errs.cel = 'Kérlek, válassz egyet.';
    }
    if (step === 4) {
      if (!vals.mikorra) errs.mikorra = 'Kérlek, válassz egyet.';
      if (!vals.keret) errs.keret = 'Kérlek, válassz egyet.';
    }
    if (step === 5) {
      if (!vals.nev.trim()) errs.nev = 'Kérlek, add meg a nevedet.';
      if (!vals.cegnev.trim()) errs.cegnev = 'Kérlek, add meg a vállalkozás nevét.';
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
      formOpenTime: formOpenTimeRef.current,
      sourcePage: window.location.pathname,
      ...tracking,
    };

    try {
      const res = await base44.functions.invoke('sendAIAudit', payload);
      if (res.data?.success) {
        clearDraft(DRAFT_KEY);
        trackGA4('generate_lead', { form_name: 'ai_automatizacio_felmero', lead_type: 'ai_automatizacio' });
        trackLead(subId, 'ai_automatizacio', 'AI automatizációs felmérő');
        setSubmitState('success');
      } else {
        trackGA4('questionnaire_submit_error', { questionnaire_name: GA4_NAME });
        setSubmitState('error');
      }
    } catch (err) {
      console.error('AI felmérő küldési hiba:', err);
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
        backLink="/ai-automatizacio-cegeknek"
        backLabel="Vissza az AI oldalra"
        theme="dark"
      />
    );
  }

  const isLast = step === STEPS.length - 1;
  const darkInputBg = 'rgba(255,255,255,0.08)';

  return (
    <div className="min-h-screen pb-16" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
      <QuestionnaireHero
        category="Személyre szabott AI-automatizációs felmérés"
        title="Derítsük ki, hol nyerhetnél vissza időt a vállalkozásodban"
        intro="5-7 perc alatt feltérképezzük az ismétlődő folyamataidat, és megmutatom, mit érdemes először automatizálni — erőltetett AI-megoldások nélkül."
        ctaLabel="Megnézem, mit automatizálhatnék"
        trustLine="Nincs kötelezettség · Nem kérünk bizalmas adatot · Emberi nyelven"
        onCTAClick={scrollToQuestionnaire}
        theme="dark"
      />

      <div ref={questionnaireRef} className="max-w-2xl mx-auto px-4 pt-6 scroll-mt-20">
        {/* Honeypot */}
        <div style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, overflow: 'hidden' }} aria-hidden="true">
          <input type="text" name="company_url" value={v.honeypot} onChange={e => set('honeypot', e.target.value)} tabIndex={-1} autoComplete="off" />
        </div>

        <QuestionnaireProgress steps={STEPS} currentStep={step} theme="dark" />

        <form onSubmit={e => { e.preventDefault(); handleNext(); }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
              className="rounded-3xl p-5 sm:p-6 md:p-8 space-y-4 mb-4"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)' }}
            >
              <h2 className="text-lg sm:text-xl font-black text-white">{STEPS[step].title}</h2>

              {/* STEP 0: Mit szeretnél javítani? */}
              {step === 0 && (
                <div className="space-y-2">
                  <FieldLabel required theme="dark">Mi a legfontosabb célod?</FieldLabel>
                  <RadioGroup options={CEL} value={v.cel} onChange={val => set('cel', val)} allowOther theme="dark" name="cel" />
                  <ErrorMsg msg={errors.cel} />
                </div>
              )}

              {/* STEP 1: Ismétlődő folyamatok */}
              {step === 1 && (
                <div className="space-y-2">
                  <FieldLabel theme="dark">Mely tevékenységek visznek el sok időt? <span className="text-xs font-normal text-white/50">(több is választható)</span></FieldLabel>
                  <CheckboxGroup options={FOLYAMATOK} values={v.folyamatok} onChange={val => set('folyamatok', val)} allowOther columns={2} theme="dark" name="folyamatok" />
                </div>
              )}

              {/* STEP 2: Ráfordított idő */}
              {step === 2 && (
                <>
                  <div className="space-y-2">
                    <FieldLabel theme="dark">Hetente körülbelül hány órát töltesz ezekkel?</FieldLabel>
                    <RadioGroup options={HETI_IDO} value={v.heti_ido} onChange={val => set('heti_ido', val)} theme="dark" name="heti_ido" />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel theme="dark">Milyen gyakran fordul elő a folyamat?</FieldLabel>
                    <RadioGroup options={GYAKORISAG} value={v.gyakorisag} onChange={val => set('gyakorisag', val)} theme="dark" name="gyakorisag" />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel theme="dark">Hány ember vesz részt benne?</FieldLabel>
                    <RadioGroup options={EMBEREK} value={v.emberek} onChange={val => set('emberek', val)} theme="dark" name="emberek" />
                  </div>
                </>
              )}

              {/* STEP 3: Jelenlegi eszközök */}
              {step === 3 && (
                <>
                  <div className="space-y-2">
                    <FieldLabel theme="dark">Milyen rendszereket használtok? <span className="text-xs font-normal text-white/50">(több is választható)</span></FieldLabel>
                    <CheckboxGroup options={RENDSZEREK} values={v.rendszerek} onChange={val => set('rendszerek', val)} allowOther columns={2} theme="dark" name="rendszerek" />
                  </div>
                  <div className="space-y-1.5">
                    <FieldLabel optional theme="dark">Írd le 3-5 mondatban a jelenlegi folyamatot</FieldLabel>
                    <textarea
                      rows={4}
                      value={v.folyamat_leiras}
                      onChange={e => set('folyamat_leiras', e.target.value)}
                      placeholder="pl. A rendelések beérkeznek e-mailben, kézzel moregyszerezzük a táblázatba, számlát készítünk, majd a futárnak továbbítjuk..."
                      className={textareaCls(false, 'dark')}
                      style={{ background: darkInputBg, color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.2)' }}
                    />
                    <Hint theme="dark">Példa: a rendelések e-mailben jönnek, kézzel rögzítjük a táblázatban, számlát állítunk ki, majd a futárnak küldjük az adatokat.</Hint>
                  </div>
                  <div
                    className="rounded-xl px-4 py-3 flex items-start gap-2 text-xs"
                    style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: 'rgba(252,165,165,0.9)' }}
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Ne adj meg jelszót, bankkártyaadatot vagy más bizalmas információt.</span>
                  </div>
                </>
              )}

              {/* STEP 4: Prioritás és keret */}
              {step === 4 && (
                <>
                  <div className="space-y-1.5">
                    <FieldLabel optional theme="dark">Melyik folyamatot szeretnéd először javítani?</FieldLabel>
                    <textarea
                      rows={2}
                      value={v.prioritasi_folyamat}
                      onChange={e => set('prioritasi_folyamat', e.target.value)}
                      placeholder="pl. az ajánlatkérések automatikus válaszadása..."
                      className={textareaCls(false, 'dark')}
                      style={{ background: darkInputBg, color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.2)' }}
                    />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel required theme="dark">Mikorra lenne szükséged a megoldásra?</FieldLabel>
                    <RadioGroup options={MIKORRA} value={v.mikorra} onChange={val => set('mikorra', val)} theme="dark" name="mikorra" />
                    <ErrorMsg msg={errors.mikorra} />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel required theme="dark">Mekkora kerettel tervezel?</FieldLabel>
                    <RadioGroup options={KERET} value={v.keret} onChange={val => set('keret', val)} theme="dark" name="keret" />
                    <ErrorMsg msg={errors.keret} />
                  </div>
                  <div className="space-y-2">
                    <FieldLabel theme="dark">Részt veszel a döntésben?</FieldLabel>
                    <RadioGroup options={DONTES} value={v.dontes} onChange={val => set('dontes', val)} theme="dark" name="dontes" />
                  </div>
                </>
              )}

              {/* STEP 5: Kapcsolat */}
              {step === 5 && (
                <>
                  <div className="space-y-1.5">
                    <FieldLabel required theme="dark">Teljes név</FieldLabel>
                    <input id="nev" name="name" type="text" autoComplete="name" value={v.nev} onChange={e => set('nev', e.target.value)} placeholder="pl. Kovács Anna" className={inputCls(errors.nev, 'dark')} style={{ background: darkInputBg, color: '#FFFFFF', borderColor: errors.nev ? '#F87171' : 'rgba(255,255,255,0.2)' }} />
                    <ErrorMsg msg={errors.nev} />
                  </div>
                  <div className="space-y-1.5">
                    <FieldLabel required theme="dark">E-mail cím</FieldLabel>
                    <input id="email" name="email" type="email" autoComplete="email" inputMode="email" value={v.email} onChange={e => set('email', e.target.value)} placeholder="pl. anna@ceg.hu" className={inputCls(errors.email, 'dark')} style={{ background: darkInputBg, color: '#FFFFFF', borderColor: errors.email ? '#F87171' : 'rgba(255,255,255,0.2)' }} />
                    <ErrorMsg msg={errors.email} />
                  </div>
                  <div className="space-y-1.5">
                    <FieldLabel optional theme="dark">Telefonszám</FieldLabel>
                    <input id="telefon" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={v.telefon} onChange={e => set('telefon', e.target.value)} placeholder="+36 30 123 4567" className={inputCls(false, 'dark')} style={{ background: darkInputBg, color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.2)' }} />
                  </div>
                  <div className="space-y-1.5">
                    <FieldLabel required theme="dark">Vállalkozás neve</FieldLabel>
                    <input id="cegnev" name="company" type="text" autoComplete="organization" value={v.cegnev} onChange={e => set('cegnev', e.target.value)} placeholder="pl. Kovács Anna Kft." className={inputCls(errors.cegnev, 'dark')} style={{ background: darkInputBg, color: '#FFFFFF', borderColor: errors.cegnev ? '#F87171' : 'rgba(255,255,255,0.2)' }} />
                    <ErrorMsg msg={errors.cegnev} />
                  </div>
                  <div className="space-y-1.5">
                    <FieldLabel optional theme="dark">Weboldal vagy közösségi oldal</FieldLabel>
                    <input id="weboldal" name="website" type="url" autoComplete="url" inputMode="url" value={v.weboldal} onChange={e => set('weboldal', e.target.value)} placeholder="pl. www.ceg.hu" className={inputCls(false, 'dark')} style={{ background: darkInputBg, color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.2)' }} />
                  </div>
                  <div className="space-y-1.5">
                    <FieldLabel optional theme="dark">Egyéb megjegyzés</FieldLabel>
                    <textarea rows={2} value={v.megjegyzes} onChange={e => set('megjegyzes', e.target.value)} placeholder="Bármilyen gondolat, kérdés..." className={textareaCls(false, 'dark')} style={{ background: darkInputBg, color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.2)' }} />
                  </div>

                  <div className="pt-2 space-y-3">
                    <label className={`flex items-start gap-3 cursor-pointer ${errors.gdprConsent ? 'text-red-400' : ''}`}>
                      <input type="checkbox" checked={v.gdprConsent} onChange={e => set('gdprConsent', e.target.checked)} className="mt-0.5 w-4 h-4 shrink-0" style={{ accentColor: '#FF7A1A' }} />
                      <span className="text-xs text-white/60 leading-relaxed">
                        Elolvastam és elfogadom az{' '}
                        <Link to="/adatkezeles" target="_blank" rel="noopener noreferrer" className="text-pulse-orange underline hover:no-underline">Adatkezelési tájékoztatót</Link>
                        . <span className="text-pulse-orange">*</span>
                      </span>
                    </label>
                    <ErrorMsg msg={errors.gdprConsent} />
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input type="checkbox" checked={v.marketingConsent} onChange={e => set('marketingConsent', e.target.checked)} className="mt-0.5 w-4 h-4 shrink-0" style={{ accentColor: '#FF7A1A' }} />
                      <span className="text-xs text-white/70 leading-relaxed">
                        Szeretnék időnként hasznos digitális tippeket és ajánlatokat kapni. (Opcionális, bármikor visszavonható.)
                      </span>
                    </label>
                  </div>

                  {submitState === 'error' && (
                    <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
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
            backLink="/ai-automatizacio-cegeknek"
            backLinkLabel="Vissza"
            theme="dark"
          />
        </form>

        <p className="text-xs text-center text-white/60 mt-4">
          A beküldés nem jár kötelezettséggel — csak a pontos javaslathoz szükséges.
        </p>
      </div>
    </div>
  );
}