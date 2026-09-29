import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import RecaptchaWidget from '../shared/RecaptchaWidget';

export default function InterestFormSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    format: 'Online',
    preference: '',
    message: '',
    recaptchaToken: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.recaptchaToken) return;
    setLoading(true);

    try {
      const verifyRes = await base44.functions.invoke('verifyRecaptcha', { token: formData.recaptchaToken });
      if (!verifyRes.data?.success) { setLoading(false); return; }
      await base44.integrations.Core.SendEmail({
        to: formData.email,
        subject: 'Köszönjük az érdeklődést! - Digitális TudásTér',
        body: `
Szia ${formData.name}!

Köszönjük, hogy jelezted az érdeklődésedet egy későbbi időpontra!

Az alábbi információkat rögzítettük:
- Név: ${formData.name}
- E-mail: ${formData.email}
- Telefonszám: ${formData.phone || 'Nincs megadva'}
- Formátum: ${formData.format}
- Ideális időpont: ${formData.preference || 'Nincs megadva'}
- Megjegyzés: ${formData.message || 'Nincs'}

Ha megfelelő időpont indul, hamarosan e-mailben értesítünk!

Üdvözlettel,
Digitális TudásTér csapata
        `,
      });

      setSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', email: '', phone: '', format: 'Online', preference: '', message: '' });
        setSubmitted(false);
      }, 4000);
    } catch (error) {
      console.error('Hiba az e-mail küldésénél:', error);
      setSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', email: '', phone: '', format: 'Online', preference: '', message: '' });
        setSubmitted(false);
      }, 4000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white via-white to-warm-pearl">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-black text-graphite mb-4">
              Nem jó egyik időpont sem?
            </h2>
            <p className="text-lg text-graphite/70 max-w-2xl mx-auto leading-relaxed">
              Ha érdekel valamelyik tanfolyam, de a meghirdetett időpont nem megfelelő, jelezd nekünk, milyen formában és mikor lenne ideális. Így könnyebben tudunk új időpontot tervezni online vagy személyes formában.
            </p>
          </motion.div>
        </div>

        {/* Form Card */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: 0.1 }}
          className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg border border-soft-border overflow-hidden">

          {/* Success state */}
          {submitted ? (
            <div className="p-12 text-center bg-gradient-to-br from-green-50 to-emerald-50">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}>
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
              </motion.div>
              <h3 className="text-2xl font-bold text-graphite mb-2">
                Köszönjük, érdeklődésedet rögzítettük!
              </h3>
              <p className="text-graphite/70">
                Hamarosan jelentkezünk az új időpont lehetőségekkel.
              </p>
            </div>
          ) : (
            <>
              {/* Form header */}
              <div className="px-8 pt-8 pb-6 border-b border-soft-border bg-gradient-to-r from-deep-purple/5 to-pulse-orange/5">
                <h3 className="text-2xl font-bold text-graphite">
                  Érdekel, de más időpont jó
                </h3>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                
                {/* Two columns on desktop */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Név */}
                  <div>
                    <label className="block text-sm font-semibold text-graphite mb-2">
                      Név *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-soft-border focus:outline-none focus:ring-2 focus:ring-pulse-orange focus:border-transparent transition-all"
                      placeholder="Neved"
                    />
                  </div>

                  {/* E-mail */}
                  <div>
                    <label className="block text-sm font-semibold text-graphite mb-2">
                      E-mail *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-soft-border focus:outline-none focus:ring-2 focus:ring-pulse-orange focus:border-transparent transition-all"
                      placeholder="email@example.com"
                    />
                  </div>
                </div>

                {/* Telefonszám */}
                <div>
                  <label className="block text-sm font-semibold text-graphite mb-2">
                    Telefonszám (opcionális)
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-soft-border focus:outline-none focus:ring-2 focus:ring-pulse-orange focus:border-transparent transition-all"
                    placeholder="+36..."
                  />
                </div>

                {/* Format + Preference side by side */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Formátum */}
                  <div>
                    <label className="block text-sm font-semibold text-graphite mb-2">
                      Online vagy személyes?
                    </label>
                    <select
                      name="format"
                      value={formData.format}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-soft-border focus:outline-none focus:ring-2 focus:ring-pulse-orange focus:border-transparent transition-all">
                      <option>Online</option>
                      <option>Személyes</option>
                      <option>Mindegy</option>
                    </select>
                  </div>

                  {/* Ideális időpont */}
                  <div>
                    <label className="block text-sm font-semibold text-graphite mb-2">
                      Milyen nap/napszak lenne ideális?
                    </label>
                    <input
                      type="text"
                      name="preference"
                      value={formData.preference}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-soft-border focus:outline-none focus:ring-2 focus:ring-pulse-orange focus:border-transparent transition-all"
                      placeholder="pl. hétfő-péntek délután"
                    />
                  </div>
                </div>

                {/* Megjegyzés */}
                <div>
                  <label className="block text-sm font-semibold text-graphite mb-2">
                    Megjegyzés
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 rounded-lg border border-soft-border focus:outline-none focus:ring-2 focus:ring-pulse-orange focus:border-transparent transition-all resize-none"
                    placeholder="Bármilyen további info, amit szeretnél megosztani..."
                  />
                </div>

                {/* reCAPTCHA */}
                <RecaptchaWidget
                  onVerify={(token) => setFormData(prev => ({ ...prev, recaptchaToken: token }))}
                  onExpire={() => setFormData(prev => ({ ...prev, recaptchaToken: '' }))}
                />

                {/* Button and footer */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-6 py-4 rounded-lg bg-gradient-to-r from-pulse-orange to-pulse-orange/80 text-white font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                    <Send className="w-5 h-5" />
                    {loading ? 'Küldés...' : 'Érdeklődés küldése'}
                  </button>
                  
                  <p className="text-xs text-graphite/50 text-center mt-4">
                    * Kötelező mező
                  </p>
                </div>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}