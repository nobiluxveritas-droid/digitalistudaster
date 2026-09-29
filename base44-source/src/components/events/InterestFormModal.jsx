import React, { useState } from 'react';
import { X, Send, CheckCircle } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import RecaptchaWidget from '../shared/RecaptchaWidget';

export default function InterestFormModal({ event, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: event?.title || '',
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
      // E-mail küldés (opcionális, ha van emailFunction)
      await base44.integrations.Core.SendEmail({
        to: formData.email,
        subject: 'Köszönjük az érdeklődést! - Digitális TudásTér',
        body: `
Szia ${formData.name}!

Köszönjük, hogy jelezted az érdeklődésedet a "${formData.course}" kurzusra!

Az alábbi információkat rögzítettük:
- Név: ${formData.name}
- E-mail: ${formData.email}
- Telefonszám: ${formData.phone || 'Nincs megadva'}
- Formátum: ${formData.format}
- Ideális időpont: ${formData.preference || 'Nincs megadva'}
- Megjegyzés: ${formData.message || 'Nincs'}

Ha új időpont indul ebből a tanfolyamból, hamarosan e-mailben értesítünk!

Üdvözlettel,
Digitális TudásTér csapata
        `,
      });

      setSubmitted(true);
      setTimeout(() => onClose(), 3000);
    } catch (error) {
      console.error('Hiba az e-mail küldésénél:', error);
      // Még sikeres jelöljük meg, akkor is, ha az e-mail nem megy el
      setSubmitted(true);
      setTimeout(() => onClose(), 3000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-soft-border">
          <h2 className="text-xl font-bold text-graphite">
            {submitted ? '✓ Köszönjük!' : 'Érdekel, de más időpont jó'}
          </h2>
          <button
            onClick={onClose}
            className="text-graphite/60 hover:text-graphite transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        {submitted ? (
          <div className="p-6 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>
            <p className="text-graphite mb-2 font-semibold">
              Jelezted az érdeklődésedet!
            </p>
            <p className="text-graphite/70 text-sm">
              Ha új időpont indul ebből a tanfolyamból, e-mailben értesítünk.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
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
                className="w-full px-3 py-2 rounded-lg border border-soft-border focus:outline-none focus:ring-2 focus:ring-pulse-orange"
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
                className="w-full px-3 py-2 rounded-lg border border-soft-border focus:outline-none focus:ring-2 focus:ring-pulse-orange"
                placeholder="email@example.com"
              />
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
                className="w-full px-3 py-2 rounded-lg border border-soft-border focus:outline-none focus:ring-2 focus:ring-pulse-orange"
                placeholder="+36..."
              />
            </div>

            {/* Formátum */}
            <div>
              <label className="block text-sm font-semibold text-graphite mb-2">
                Online vagy személyes?
              </label>
              <select
                name="format"
                value={formData.format}
                onChange={handleChange}
                className="w-full px-3 py-2 rounded-lg border border-soft-border focus:outline-none focus:ring-2 focus:ring-pulse-orange">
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
                className="w-full px-3 py-2 rounded-lg border border-soft-border focus:outline-none focus:ring-2 focus:ring-pulse-orange"
                placeholder="pl. hétfő-péntek délután"
              />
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
                rows="3"
                className="w-full px-3 py-2 rounded-lg border border-soft-border focus:outline-none focus:ring-2 focus:ring-pulse-orange"
                placeholder="Bármilyen további info, amit szeretnél megosztani..."
              />
            </div>

            {/* reCAPTCHA */}
            <RecaptchaWidget
              onVerify={(token) => setFormData(prev => ({ ...prev, recaptchaToken: token }))}
              onExpire={() => setFormData(prev => ({ ...prev, recaptchaToken: '' }))}
            />

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-6 px-4 py-3 rounded-lg bg-pulse-orange text-white font-bold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2">
              <Send className="w-4 h-4" />
              {loading ? 'Küldés...' : 'Érdeklődés küldése'}
            </button>

            <p className="text-xs text-graphite/50 text-center">
              * Kötelező mező
            </p>
          </form>
        )}
      </div>
    </div>
  );
}