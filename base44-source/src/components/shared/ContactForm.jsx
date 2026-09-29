import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import RecaptchaWidget from './RecaptchaWidget';
import { trackGenerateLead, trackConsultationRequestClick, trackConsultationRequestSubmit } from '@/lib/analytics';

const INTEREST_TYPES = [
'Konzultáció',
'Tanfolyam érdeklődés',
'AI képzés',
'AI automatizáció cégeknek',
'Weboldal készítés',
'Webshop készítés',
'SYNK együttműködés',
'Egyéb'];


function getUtmParams() {
  if (typeof window === 'undefined') return {};
  const p = new URLSearchParams(window.location.search);
  return {
    utmSource: p.get('utm_source') || '',
    utmMedium: p.get('utm_medium') || '',
    utmCampaign: p.get('utm_campaign') || '',
    utmContent: p.get('utm_content') || '',
    utmTerm: p.get('utm_term') || ''
  };
}

export default function ContactForm({
  defaultInterest = '',
  title = 'Küldj üzenetet!',
  formType = 'Kapcsolatfelvétel',
  serviceName = ''
}) {
  const [form, setForm] = useState({
    lastName: '',
    firstName: '',
    email: '',
    phone: '',
    interest: defaultInterest,
    message: '',
    gdprConsent: false,
    marketingConsent: false,
    website: '', // honeypot
    recaptchaToken: ''
  });
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState('idle'); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('');

  // Track CTA click on mount (form visible = intent)
  useEffect(() => {
    trackConsultationRequestClick(formType);
  }, [formType]);

  const setField = (key, value) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.lastName.trim()) e.lastName = 'Kötelező mező';
    if (!form.firstName.trim()) e.firstName = 'Kötelező mező';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Érvényes e-mail cím szükséges';
    if (!form.phone.trim()) e.phone = 'Kötelező mező';
    if (!form.gdprConsent) e.gdprConsent = 'Az adatkezelési tájékoztató elfogadása kötelező';
    if (!form.recaptchaToken) e.recaptchaToken = 'Kérjük, erősítsd meg, hogy nem vagy robot.';
    if (form.message.length > 500) e.message = 'Maximum 500 karakter';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {setErrors(errs);return;}

    setSubmitState('loading');
    setErrorMsg('');

    const utm = getUtmParams();
    const payload = {
      ...form,
      formType,
      serviceName,
      sourcePage: typeof window !== 'undefined' ? window.location.pathname : '',
      referrer: typeof document !== 'undefined' ? document.referrer : '',
      userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
      ...utm
    };

    const res = await base44.functions.invoke('sendConsultationRequest', payload);

    if (res.data?.success) {
      setSubmitState('success');
      trackConsultationRequestSubmit(formType);
      trackGenerateLead({
        formType,
        leadType: form.interest || formType,
        pagePath: payload.sourcePage,
        sourcePage: payload.sourcePage,
        serviceName,
        ...utm
      });
    } else {
      setSubmitState('error');
      setErrorMsg(res.data?.error || 'Valamiért nem sikerült elküldeni az üzenetet. Kérlek, próbáld újra, vagy írj közvetlenül az info@digitalistudaster.hu címre.');
    }
  };

  if (submitState === 'success') {
    return (
      <div className="bg-white rounded-3xl border border-soft-border p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-bold text-graphite mb-2">Köszönjük, megérkezett a megkeresésed!</h3>
        <p className="text-muted-foreground">Hamarosan jelentkezünk. Küldtünk egy visszaigazolót a megadott e-mail címre.</p>
      </div>);

  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-soft-border p-6 md:p-8 space-y-5" noValidate autoComplete="on">
      <h3 className="text-xl font-bold text-graphite">{title}</h3>

      {/* Honeypot – hidden from humans, visible to bots */}
      <div style={{ position: 'absolute', left: '-9999px', opacity: 0, height: 0, overflow: 'hidden' }} aria-hidden="true">
        <input
          type="text"
          name="website"
          value={form.website}
          onChange={(e) => setField('website', e.target.value)}
          tabIndex={-1}
          autoComplete="off" />
        
      </div>

      {/* Name row */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="cf-lastname">Vezetéknév <span className="text-red-500">*</span></Label>
          <Input
            id="cf-lastname"
            name="family-name"
            autoComplete="family-name"
            value={form.lastName}
            onChange={(e) => setField('lastName', e.target.value)}
            placeholder="Kovács"
            className={`rounded-xl border-soft-border ${errors.lastName ? 'border-red-400 focus-visible:ring-red-300' : ''}`} />
          
          {errors.lastName && <p className="text-xs text-red-500">{errors.lastName}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cf-firstname">Keresztnév <span className="text-red-500">*</span></Label>
          <Input
            id="cf-firstname"
            name="given-name"
            autoComplete="given-name"
            value={form.firstName}
            onChange={(e) => setField('firstName', e.target.value)}
            placeholder="Anna"
            className={`rounded-xl border-soft-border ${errors.firstName ? 'border-red-400 focus-visible:ring-red-300' : ''}`} />
          
          {errors.firstName && <p className="text-xs text-red-500">{errors.firstName}</p>}
        </div>
      </div>

      {/* Email + Phone */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="cf-email">E-mail cím <span className="text-red-500">*</span></Label>
          <Input
            id="cf-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => setField('email', e.target.value)}
            placeholder="pl. anna@gmail.com"
            className={`rounded-xl border-soft-border ${errors.email ? 'border-red-400 focus-visible:ring-red-300' : ''}`} />
          
          {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cf-phone">Telefonszám <span className="text-red-500">*</span></Label>
          <Input
            id="cf-phone"
            name="tel"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => setField('phone', e.target.value)}
            placeholder="+36 30 123 4567"
            className={`rounded-xl border-soft-border ${errors.phone ? 'border-red-400 focus-visible:ring-red-300' : ''}`} />
          
          {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
        </div>
      </div>

      {/* Interest type */}
      <div className="space-y-1.5">
        <Label>Érdeklődés típusa</Label>
        <Select value={form.interest} onValueChange={(v) => setField('interest', v)}>
          <SelectTrigger className="rounded-xl border-soft-border">
            <SelectValue placeholder="Válassz témát (opcionális)..." />
          </SelectTrigger>
          <SelectContent>
            {INTEREST_TYPES.map((t) =>
            <SelectItem key={t} value={t}>{t}</SelectItem>
            )}
          </SelectContent>
        </Select>
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <Label htmlFor="cf-message">
          Üzenet <span className="text-muted-foreground text-xs font-normal">(opcionális, max. 500 karakter)</span>
        </Label>
        <Textarea
          id="cf-message"
          rows={4}
          value={form.message}
          onChange={(e) => setField('message', e.target.value.slice(0, 500))}
          placeholder="Miben segíthetek? Mire lennél kíváncsi?"
          className={`rounded-xl border-soft-border resize-none ${errors.message ? 'border-red-400 focus-visible:ring-red-300' : ''}`} />
        
        <div className="flex justify-between">
          {errors.message ? <p className="text-xs text-red-500">{errors.message}</p> : <span />}
          <p className="text-xs text-muted-foreground">{form.message.length}/500</p>
        </div>
      </div>

      {/* GDPR */}
      <div className="space-y-3 pt-1">
        <label className={`flex items-start gap-3 cursor-pointer group ${errors.gdprConsent ? 'text-red-500' : ''}`}>
          <input
            type="checkbox"
            checked={form.gdprConsent}
            onChange={(e) => setField('gdprConsent', e.target.checked)}
            className="mt-0.5 w-4 h-4 accent-pulse-orange cursor-pointer shrink-0" />
          
          <span className="text-xs text-muted-foreground leading-relaxed group-hover:text-graphite transition-colors">
            Elfogadom az{' '}
            <a href="/adatkezeles" className="text-pulse-orange underline hover:no-underline" target="_blank" rel="noopener noreferrer">Adatkezelési tájékoztatót</a>
            {' '}és hozzájárulok adataim kezeléséhez.{' '}
            <span className="text-red-500">*</span>
          </span>
        </label>
        {errors.gdprConsent && <p className="text-xs text-red-500 pl-7">{errors.gdprConsent}</p>}

        <label className="flex items-start gap-3 cursor-pointer group">
          <input
            type="checkbox"
            checked={form.marketingConsent}
            onChange={(e) => setField('marketingConsent', e.target.checked)}
            className="mt-0.5 w-4 h-4 accent-pulse-orange cursor-pointer shrink-0" />
          
          <span className="text-xs text-muted-foreground leading-relaxed group-hover:text-graphite transition-colors">
            Szeretnék értesítést kapni tanfolyamokról, újdonságokról és hasznos tartalmakról. (Opcionális, bármikor visszavonható.)
          </span>
        </label>
      </div>

      {/* reCAPTCHA */}
      <div className="space-y-1.5">
        <RecaptchaWidget
          onVerify={(token) => setField('recaptchaToken', token)}
          onExpire={() => setField('recaptchaToken', '')}
        />
        {errors.recaptchaToken && <p className="text-xs text-red-500">{errors.recaptchaToken}</p>}
      </div>

      {/* Error */}
      {submitState === 'error' &&
      <div className="flex items-start gap-2 text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl px-4 py-3">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      }

      {/* Submit */}
      <button
        type="submit"
        disabled={submitState === 'loading'}
        className="w-full py-3.5 rounded-xl text-white font-bold text-base transition-all hover:scale-[1.01] disabled:opacity-60 flex items-center justify-center gap-2"
        style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 4px 20px rgba(255,122,26,0.3)' }}>
        
        {submitState === 'loading' ?
        <><Loader2 className="w-4 h-4 animate-spin" /> Küldés...</> :
        <><Send className="w-4 h-4" /> Elküldöm</>}
      </button>

      <p className="text-xs text-center text-muted-foreground">
        A <span className="text-red-500">*</span>-gal jelölt mezők kitöltése kötelező.
      </p>
    </form>);

}