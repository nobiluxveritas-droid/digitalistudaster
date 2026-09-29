import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { COURSES } from '@/data';
import RecaptchaWidget from '../shared/RecaptchaWidget';

export default function CompactInterestForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    format: 'Online',
    preferred_date: '',
    preferred_time: '',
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
- Érdeklődés: ${formData.course || 'Nincs megadva'}
- Formátum: ${formData.format}
- Ideális dátum: ${formData.preferred_date || 'Nincs megadva'}
- Ideális napszak: ${formData.preferred_time || 'Nincs megadva'}
- Megjegyzés: ${formData.message || 'Nincs'}

Ha megfelelő időpont indul, hamarosan e-mailben értesítünk!

Üdvözlettel,
Digitális TudásTér csapata
        `,
      });

      setSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', email: '', phone: '', course: '', format: 'Online', preferred_date: '', preferred_time: '', message: '' });
        setSubmitted(false);
      }, 4000);
    } catch (error) {
      console.error('Hiba az e-mail küldésénél:', error);
      setSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', email: '', phone: '', course: '', format: 'Online', preferred_date: '', preferred_time: '', message: '' });
        setSubmitted(false);
      }, 4000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-white to-warm-pearl/50">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        {!submitted && (
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-graphite mb-2">
              Nem jó egyik időpont sem?
            </h2>
            <p className="text-graphite/70 text-sm max-w-xl mx-auto">
              Jelezd, milyen időpont vagy képzési forma lenne számodra megfelelő, és figyelembe vesszük az új alkalmak tervezésénél.
            </p>
          </div>
        )}

        {/* Compact form */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto bg-white rounded-2xl border border-soft-border overflow-hidden">

          {submitted ? (
            <div className="p-8 text-center bg-gradient-to-br from-green-50 to-emerald-50">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}>
                <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-7 h-7 text-green-600" />
                </div>
              </motion.div>
              <p className="text-graphite font-bold mb-1">Köszönjük, érdeklődésedet rögzítettük!</p>
              <p className="text-graphite/70 text-sm">Hamarosan jelentkezünk az új időpont lehetőségekkel.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Név *"
                  className="px-4 py-2.5 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="E-mail *"
                  className="px-4 py-2.5 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Telefonszám (opcionális)"
                  className="px-4 py-2.5 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange"
                />
                <select
                  name="format"
                  value={formData.format}
                  onChange={handleChange}
                  className="px-4 py-2.5 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange">
                  <option>Online</option>
                  <option>Személyes</option>
                  <option>Mindegy</option>
                </select>
              </div>

              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange bg-white">
                <option value="">Melyik tanfolyam vagy program érdekli? *</option>
                {COURSES
                  .filter((c) => !c.isService)
                  .sort((a, b) => a.title.localeCompare(b.title, 'hu'))
                  .map((course) => (
                    <option key={course.id} value={course.title}>
                      {course.title}{course.isProgram ? ' (program)' : ''}
                    </option>
                  ))}
                <option value="Még nem tudom / konzultációt kérek">Még nem tudom, konzultációt kérek</option>
              </select>

              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="date"
                  name="preferred_date"
                  value={formData.preferred_date}
                  onChange={handleChange}
                  className="px-4 py-2.5 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange bg-white" />
                <select
                  name="preferred_time"
                  value={formData.preferred_time}
                  onChange={handleChange}
                  className="px-4 py-2.5 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange bg-white">
                  <option value="">Ideális napszak</option>
                  <option>Délelőtt</option>
                  <option>Délután</option>
                  <option>Este</option>
                  <option>Hétvége</option>
                  <option>Mindegy</option>
                </select>
              </div>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="2"
                placeholder="Megjegyzés (opcionális)"
                className="w-full px-4 py-2.5 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange resize-none"
              />

              <RecaptchaWidget
                onVerify={(token) => setFormData(prev => ({ ...prev, recaptchaToken: token }))}
                onExpire={() => setFormData(prev => ({ ...prev, recaptchaToken: '' }))}
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full px-4 py-3 rounded-lg bg-gradient-to-r from-pulse-orange to-pulse-orange/80 text-white font-bold text-sm hover:shadow-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                <Send className="w-4 h-4" />
                {loading ? 'Küldés...' : 'Érdeklődés küldése'}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}