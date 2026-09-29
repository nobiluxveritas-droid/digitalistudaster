import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, Loader2, ArrowRight, Info } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import RecaptchaWidget from '../components/shared/RecaptchaWidget';

export default function ElallasUrlap() {
  const [form, setForm] = useState({
    nev: '',
    email: '',
    rendelesSzam: '',
    vasarlasDatuma: '',
    termekNev: '',
    megjegyzes: '',
    recaptchaToken: '',
  });
  const [submitState, setSubmitState] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const setField = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const validate = () => {
    if (!form.nev.trim()) return 'A vásárló neve kötelező.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return 'Érvényes e-mail cím szükséges.';
    if (!form.rendelesSzam.trim()) return 'A rendelés azonosítója kötelező.';
    if (!form.vasarlasDatuma) return 'A vásárlás időpontja kötelező.';
    if (!form.termekNev.trim()) return 'Az érintett termék megnevezése kötelező.';
    if (!form.recaptchaToken) return 'Kérjük, erősítsd meg, hogy nem vagy robot.';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) { setErrorMsg(err); return; }
    setErrorMsg('');
    setSubmitState('loading');

    try {
      const verifyRes = await base44.functions.invoke('verifyRecaptcha', { token: form.recaptchaToken });
      if (!verifyRes.data?.success) {
        setErrorMsg('A reCAPTCHA ellenőrzés sikertelen. Kérjük, próbáld újra.');
        setSubmitState('error');
        return;
      }
    } catch (verifyErr) {
      console.error('reCAPTCHA verification error:', verifyErr);
      setErrorMsg('A reCAPTCHA ellenőrzés sikertelen.');
      setSubmitState('error');
      return;
    }

    const body = `
Elállási nyilatkozat beérkezett a weboldalról.

Vásárló neve: ${form.nev}
E-mail cím: ${form.email}
Rendelés azonosítója: ${form.rendelesSzam}
Vásárlás időpontja: ${form.vasarlasDatuma}
Érintett termék: ${form.termekNev}
Megjegyzés: ${form.megjegyzes || '(nincs)'}
    `.trim();

    const res = await base44.integrations.Core.SendEmail({
      to: 'info@digitalistudaster.hu',
      subject: `Elállási nyilatkozat – ${form.nev} (${form.rendelesSzam})`,
      body,
    });

    // Also send confirmation to the customer
    await base44.integrations.Core.SendEmail({
      to: form.email,
      subject: 'Elállási nyilatkozat – visszaigazolás | Digitális TudásTér',
      body: `Kedves ${form.nev}!

Megkaptuk az elállási nyilatkozatodat. Az alábbiakban összefoglaljuk a beküldött adatokat:

Rendelés azonosítója: ${form.rendelesSzam}
Vásárlás időpontja: ${form.vasarlasDatuma}
Érintett termék: ${form.termekNev}

A beérkezett elállási nyilatkozatot feldolgozzuk, és szükség esetén e-mailben tájékoztatunk a további teendőkről.

Üdvözlettel,
Digitális TudásTér csapata`,
    });

    setSubmitState('success');
  };

  if (submitState === 'success') {
    return (
      <div className="min-h-screen bg-warm-pearl flex items-center justify-center px-4 py-20">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto text-center bg-white rounded-3xl border border-soft-border p-10 shadow-lg">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-black text-graphite mb-3">Elállási nyilatkozat beküldve!</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Rendszerünk visszaigazolást küldött a megadott e-mail címre. A beérkezett nyilatkozatot feldolgozzuk, és szükség esetén felvesszük veled a kapcsolatot.
          </p>
          <a href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-bold"
            style={{ background: '#F97316' }}>
            Vissza a főoldalra
          </a>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-warm-pearl py-16 px-4">
      <div className="max-w-xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-black text-graphite mb-3">Elállás a szerződéstől</h1>
            <p className="text-muted-foreground leading-relaxed text-sm mb-3">
              Ezen az oldalon jelezheted, ha szeretnél elállni a webáruházban leadott rendeléstől.
            </p>
            <p className="text-muted-foreground leading-relaxed text-sm mb-3">
              Az elállási nyilatkozat beküldéséhez kérjük, add meg a szükséges adatokat, például a neved, e-mail címed, a rendelés számát és az érintett termék megnevezését. A nyilatkozat elküldése után rendszerünk automatikus visszaigazolást küld a megadott e-mail címre, amely tartalmazza a beküldés adatait és azonosítóját.
            </p>
            <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-800">
              <Info className="w-4 h-4 shrink-0 mt-0.5" />
              <span>Fontos, hogy az elállási jog gyakorlásához nem szükséges indoklást megadnod.</span>
            </div>
          </div>

          {/* Info box */}
          <div className="bg-deep-purple/5 border border-deep-purple/15 rounded-2xl px-5 py-4 mb-7 text-sm text-graphite/80 leading-relaxed">
            <strong className="text-graphite">A beérkezett elállási nyilatkozatot feldolgozzuk, és a további teendőkről szükség esetén e-mailben tájékoztatunk.</strong>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-soft-border p-6 md:p-8 space-y-5 shadow-sm">

            {/* Vásárló neve */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-graphite">
                Vásárló neve <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.nev}
                onChange={e => setField('nev', e.target.value)}
                placeholder="pl. Kovács Anna"
                className="w-full px-4 py-3 rounded-xl border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange"
              />
            </div>

            {/* E-mail */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-graphite">
                Vásárló e-mail címe <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                value={form.email}
                onChange={e => setField('email', e.target.value)}
                placeholder="pl. anna@gmail.com"
                className="w-full px-4 py-3 rounded-xl border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange"
              />
            </div>

            {/* Rendelés azonosítója */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-graphite flex items-center gap-1.5">
                Megrendelés azonosítója <span className="text-red-500">*</span>
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-muted text-muted-foreground text-xs cursor-help"
                  title="A megrendelés visszaigazolójában vagy a Stripe-fizetési e-mailben található.">?</span>
              </label>
              <input
                type="text"
                value={form.rendelesSzam}
                onChange={e => setField('rendelesSzam', e.target.value)}
                placeholder="pl. cs_live_xxxxxxxxxxxx"
                className="w-full px-4 py-3 rounded-xl border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange"
              />
            </div>

            {/* Vásárlás időpontja */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-graphite">
                Vásárlás időpontja <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={form.vasarlasDatuma}
                onChange={e => setField('vasarlasDatuma', e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange"
              />
            </div>

            {/* Érintett termék */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-graphite">
                Érintett termék megnevezése <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.termekNev}
                onChange={e => setField('termekNev', e.target.value)}
                placeholder="pl. AI Alapozó Képzés"
                className="w-full px-4 py-3 rounded-xl border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange"
              />
            </div>

            {/* Megjegyzés */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-graphite">
                Megjegyzés <span className="text-muted-foreground font-normal">(nem kötelező)</span>
              </label>
              <textarea
                rows={4}
                value={form.megjegyzes}
                onChange={e => setField('megjegyzes', e.target.value.slice(0, 500))}
                placeholder="Ide írhatod, ha van bármilyen további megjegyzésed..."
                className="w-full px-4 py-3 rounded-xl border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange resize-none"
              />
              <p className="text-xs text-right text-muted-foreground">{form.megjegyzes.length}/500</p>
            </div>

            {/* reCAPTCHA */}
            <div>
              <RecaptchaWidget
                onVerify={(token) => setField('recaptchaToken', token)}
                onExpire={() => setField('recaptchaToken', '')}
              />
            </div>

            {/* Error */}
            {(submitState === 'error' || errorMsg) && (
              <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg || 'Hiba történt. Kérjük próbáld újra.'}</span>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={submitState === 'loading'}
              className="w-full py-4 rounded-xl text-white font-black text-base transition-all hover:scale-[1.01] disabled:opacity-60 flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 6px 24px rgba(255,122,26,0.35)' }}>
              {submitState === 'loading'
                ? <><Loader2 className="w-4 h-4 animate-spin" /> Küldés...</>
                : <><ArrowRight className="w-4 h-4" /> Elállás megerősítése</>}
            </button>

            <p className="text-xs text-center text-muted-foreground">
              A <span className="text-red-500">*</span>-gal jelölt mezők kitöltése kötelező.
            </p>
          </form>

          <p className="text-xs text-center text-muted-foreground mt-6">
            Kérdés esetén írj nekünk:{' '}
            <a href="mailto:info@digitalistudaster.hu" className="text-pulse-orange hover:underline">
              info@digitalistudaster.hu
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
}