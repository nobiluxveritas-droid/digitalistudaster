import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Send, CheckCircle, Users, MapPin, Target, Calendar, FileText } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import RecaptchaWidget from './RecaptchaWidget';

export default function CompanyInquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    cegnev: '',
    nev: '',
    email: '',
    telefon: '',
    letszam: '',
    tematika: '',
    forma: '',
    helyszin: '',
    szint: '',
    cel: '',
    idopont: '',
    szamla: '',
    megjegyzes: '',
    adatkezeles: false,
    recaptchaToken: ''
  });

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.adatkezeles || !form.recaptchaToken) return;
    setLoading(true);

    try {
      const verifyRes = await base44.functions.invoke('verifyRecaptcha', { token: form.recaptchaToken });
      if (!verifyRes.data?.success) { setLoading(false); return; }
      const emailBody = `
        <h2>Új céges ajánlatkérés</h2>
        <p><strong>Cégnév:</strong> ${form.cegnev}</p>
        <p><strong>Kapcsolattartó neve:</strong> ${form.nev}</p>
        <p><strong>E-mail cím:</strong> ${form.email}</p>
        <p><strong>Telefonszám:</strong> ${form.telefon}</p>
        <p><strong>Létszám:</strong> ${form.letszam}</p>
        <p><strong>Témakör:</strong> ${form.tematika}</p>
        <p><strong>Online vagy személyes:</strong> ${form.forma}</p>
        <p><strong>Helyszín:</strong> ${form.helyszin}</p>
        <p><strong>Tudásszint:</strong> ${form.szint}</p>
        <p><strong>Fő cél:</strong> ${form.cel}</p>
        <p><strong>Ideális időpont:</strong> ${form.idopont}</p>
        <p><strong>Számla szükséges:</strong> ${form.szamla}</p>
        <p><strong>Megjegyzés:</strong> ${form.megjegyzes}</p>
      `;

      await base44.integrations.Core.SendEmail({
        to: 'hello@digitalistudaster.hu',
        subject: `Új céges ajánlatkérés - ${form.cegnev || form.nev}`,
        body: emailBody
      });

      setSubmitted(true);
    } catch (error) {
      console.error('Hiba a küldéskor:', error);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-3xl border-2 border-green-500/30 shadow-xl p-8 text-center max-w-2xl mx-auto">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-black text-graphite mb-2">Köszönjük az ajánlatkérést!</h3>
        <p className="text-graphite/60 mb-4">Hamarosan felvesszük veled a kapcsolatot és egyedi ajánlatot küldünk.</p>
        <button onClick={() => {setSubmitted(false);setForm({ cegnev: '', nev: '', email: '', telefon: '', letszam: '', tematika: '', forma: '', helyszin: '', szint: '', cel: '', idopont: '', szamla: '', megjegyzes: '', adatkezeles: false });}}
        className="text-sm font-semibold text-pulse-orange hover:underline">
          Új ajánlatkérés küldése
        </button>
      </motion.div>);

  }

  const inputClass = "w-full px-4 py-3 rounded-xl border border-soft-border bg-white text-graphite text-sm focus:outline-none focus:border-pulse-orange focus:ring-2 focus:ring-pulse-orange/20 transition-all";
  const labelClass = "block text-sm font-semibold text-graphite mb-1.5";

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white rounded-3xl border border-soft-border shadow-xl p-6 md:p-8 max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pulse-orange to-deep-purple flex items-center justify-center">
          <Building2 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-xl font-black text-graphite">Céges ajánlatkérés</h3>
          <p className="text-sm text-graphite/50">Töltsd ki, és 24 órán belül egyedi ajánlatot küldünk.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Cégnév *</label>
            <input type="text" required value={form.cegnev} onChange={(e) => handleChange('cegnev', e.target.value)}
            className={inputClass} placeholder="Céged neve" />
          </div>
          <div>
            <label className={labelClass}>Kapcsolattartó neve *</label>
            <input type="text" required value={form.nev} onChange={(e) => handleChange('nev', e.target.value)}
            className={inputClass} placeholder="Teljes neved" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>E-mail cím *</label>
            <input type="email" required value={form.email} onChange={(e) => handleChange('email', e.target.value)}
            className={inputClass} placeholder="email@cegnev.hu" />
          </div>
          <div>
            <label className={labelClass}>Telefonszám *</label>
            <input type="tel" required value={form.telefon} onChange={(e) => handleChange('telefon', e.target.value)}
            className={inputClass} placeholder="+36 30 123 4567" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}><Users className="w-4 h-4 inline mr-1" />Hány fő venne részt? *</label>
            <input type="text" required value={form.letszam} onChange={(e) => handleChange('letszam', e.target.value)}
            className={inputClass} placeholder="pl. 8 fő" />
          </div>
          <div>
            <label className={labelClass}><Target className="w-4 h-4 inline mr-1" />Melyik tanfolyam vagy témakör? *</label>
            <input type="text" required value={form.tematika} onChange={(e) => handleChange('tematika', e.target.value)}
            className={inputClass} placeholder="pl. Google tanfolyam, AI képzés" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Online vagy személyes?</label>
            <select value={form.forma} onChange={(e) => handleChange('forma', e.target.value)}
            className={inputClass}>
              <option value="">Válassz...</option>
              <option value="Online">Online</option>
              <option value="Személyes">Személyes</option>
              <option value="Mindkettő">Mindkettő lehetséges</option>
            </select>
          </div>
          <div>
            <label className={labelClass}><MapPin className="w-4 h-4 inline mr-1" />Ha személyes, melyik városban?</label>
            <input type="text" value={form.helyszin} onChange={(e) => handleChange('helyszin', e.target.value)}
            className={inputClass} placeholder="Város" />
          </div>
        </div>

        <div>
          <label className={labelClass}>Milyen tudásszinten vannak a résztvevők?</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {['Teljesen kezdő', 'Alap szint', 'Középhaladó', 'Vegyes csoport'].map((opt) =>
            <button key={opt} type="button" onClick={() => handleChange('szint', opt)}
            className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
            form.szint === opt ?
            'bg-pulse-orange text-white border-pulse-orange' :
            'bg-white text-graphite/60 border-soft-border hover:border-pulse-orange/40'}`
            }>
                {opt}
              </button>
            )}
          </div>
        </div>

        <div>
          <label className={labelClass}><Target className="w-4 h-4 inline mr-1" />Mi a fő cél?</label>
          <select value={form.cel} onChange={(e) => handleChange('cel', e.target.value)}
          className={inputClass}>
            <option value="">Válassz...</option>
            <option value="Munkatársak digitális alapozása">Munkatársak digitális alapozása</option>
            <option value="Google rendszer használata">Google rendszer használata</option>
            <option value="Canva / marketinganyag készítés">Canva / marketinganyag készítés</option>
            <option value="AI használat">AI használat</option>
            <option value="Webshop / admin képzés">Webshop / admin képzés</option>
            <option value="Egyéb">Egyéb</option>
          </select>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}><Calendar className="w-4 h-4 inline mr-1" />Mikor lenne ideális?</label>
            <input type="text" value={form.idopont} onChange={(e) => handleChange('idopont', e.target.value)}
            className={inputClass} placeholder="pl. Szeptember, hetente 2 óra" />
          </div>
          







          
        </div>

        <div>
          <label className={labelClass}>Egyéb megjegyzés</label>
          <textarea rows={3} value={form.megjegyzes} onChange={(e) => handleChange('megjegyzes', e.target.value)}
          className={inputClass} placeholder="Bármi, amit fontos megemlíteni..." />
        </div>

        <label className="flex items-start gap-3 cursor-pointer">
          <input type="checkbox" required checked={form.adatkezeles} onChange={(e) => handleChange('adatkezeles', e.target.checked)}
          className="mt-1 w-4 h-4 accent-pulse-orange" />
          <span className="text-xs text-graphite/60 leading-relaxed">
            Hozzájárulok, hogy a megadott adataimat az ajánlatkérés feldolgozása érdekében kezeljék. Az adatkezelésről az{' '}
            <a href="/adatkezeles" className="text-pulse-orange underline" target="_blank" rel="noopener noreferrer">adatkezelési tájékoztatóban</a> olvashatok.
          </span>
        </label>

        <RecaptchaWidget
          onVerify={(token) => handleChange('recaptchaToken', token)}
          onExpire={() => handleChange('recaptchaToken', '')}
        />

        <button type="submit" disabled={loading || !form.adatkezeles || !form.recaptchaToken}
        className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-white font-black text-base transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 8px 32px rgba(255,122,26,0.4)' }}>
          {loading ?
          <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Küldés...
            </> :

          <>
              <Send className="w-5 h-5" />
              Céges ajánlatot kérek
            </>
          }
        </button>
      </form>
    </motion.div>);

}