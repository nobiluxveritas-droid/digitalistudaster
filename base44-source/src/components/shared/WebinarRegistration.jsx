import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, Calendar, Clock, Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { formatEventDate, formatEventTime } from '../../data';
import { getEventCategoryColor } from '../../lib/categoryColors';

export default function WebinarRegistration({ course, occurrences }) {
  const [selectedOcc, setSelectedOcc] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [consents, setConsents] = useState({ marketing: false, sms: false });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const todayStr = new Date().toISOString().split('T')[0];
  const availableOccs = (occurrences || []).filter(o => o.date >= todayStr && o.status !== 'cancelled' && o.status !== 'closed');

  // Auto-select if only one
  useEffect(() => {
    if (availableOccs.length === 1) setSelectedOcc(availableOccs[0]);
  }, [availableOccs.length]);

  const color = getEventCategoryColor({ category: course.category, eventType: 'webinar' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) { setError('Kérlek add meg a neved és e-mail címed!'); return; }
    if (availableOccs.length > 1 && !selectedOcc) { setError('Kérlek válassz időpontot!'); return; }

    setLoading(true);
    setError('');

    try {
      const occ = selectedOcc || availableOccs[0];
      const res = await base44.functions.invoke('registerWebinar', {
        webinarTitle: course.title,
        courseTitle: course.title,
        webinarDate: occ?.date,
        webinarTime: occ?.start_time,
        occurrenceId: occ?.id,
        occurrenceDate: occ?.date,
        customerName: form.name,
        customerEmail: form.email,
        customerPhone: form.phone,
        consentMarketing: consents.marketing,
        consentSms: consents.sms,
      });

      if (res.data?.success) {
        setSubmitted(true);
      } else {
        setError(res.data?.error || 'Hiba történt. Kérlek próbáld újra.');
      }
    } catch (err) {
      setError('Hiba történt a jelentkezéskor.');
    }
    setLoading(false);
  };

  if (submitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl p-8 text-center"
        style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.08), rgba(16,185,129,0.08))', border: `1px solid ${color.primary}40` }}>
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-xl font-black text-graphite mb-2">Sikeres jelentkezés! 🎉</h3>
        <p className="text-graphite/70 text-sm max-w-md mx-auto">
          Hamarosan e-mailben küldjük a csatlakozási linket és a részletes információkat.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="rounded-2xl overflow-hidden" style={{ border: `1px solid ${color.primary}30` }}>
      {/* Header */}
      <div className="p-5 text-white" style={{ background: `linear-gradient(135deg, ${color.primary}, ${color.primary}dd)` }}>
        <h3 className="font-black text-lg flex items-center gap-2">
          <Calendar className="w-5 h-5" /> Jelentkezés a webinárra
        </h3>
        <p className="text-white/80 text-sm mt-1">{course.title}</p>
      </div>

      <form onSubmit={handleSubmit} className="p-5 space-y-4 bg-white">
        {/* Date selection */}
        {availableOccs.length > 1 && (
          <div>
            <label className="block text-sm font-bold text-graphite mb-2">Válassz időpontot *</label>
            <div className="space-y-2">
              {availableOccs.map((occ) => {
                const selected = selectedOcc?.id === occ.id;
                return (
                  <button key={occ.id} type="button" onClick={() => setSelectedOcc(occ)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${selected ? 'scale-[1.01]' : 'hover:border-gray-300'}`}
                    style={{ borderColor: selected ? color.primary : '#E8DED3', background: selected ? color.primary + '08' : 'white' }}>
                    <div className="text-center shrink-0 w-12">
                      <p className="text-[10px] font-bold uppercase" style={{ color: color.primary }}>{formatEventDate(occ.date).split(' ').slice(-2)[0]}</p>
                      <p className="text-lg font-black text-graphite leading-none">{new Date(occ.date + 'T00:00:00').getDate()}</p>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-graphite flex items-center gap-1">
                        <Clock className="w-3 h-3 text-graphite/40" /> {formatEventTime(occ.start_time) || 'Időpont hamarosan'}
                      </p>
                      <p className="text-xs text-graphite/50">{occ.delivery_mode === 'recorded' ? 'Visszanézhető' : 'Online élő'}</p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 shrink-0 ${selected ? 'border-transparent' : 'border-gray-300'}`}
                      style={selected ? { background: color.primary } : {}} />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {availableOccs.length === 1 && (
          <div className="rounded-xl p-3 flex items-center gap-3" style={{ background: color.primary + '08', border: `1px solid ${color.primary}20` }}>
            <Calendar className="w-4 h-4" style={{ color: color.primary }} />
            <div>
              <p className="text-sm font-bold text-graphite">{formatEventDate(availableOccs[0].date)}</p>
              <p className="text-xs text-graphite/50">{formatEventTime(availableOccs[0].start_time)} • {availableOccs[0].delivery_mode === 'recorded' ? 'Visszanézhető' : 'Online élő'}</p>
            </div>
          </div>
        )}

        {/* Form fields */}
        <div className="space-y-3">
          <input type="text" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required
            placeholder="Teljes néved *"
            className="w-full px-4 py-2.5 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30" />
          <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required
            placeholder="E-mail cím *"
            className="w-full px-4 py-2.5 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30" />
          <input type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
            placeholder="Telefonszám (opcionális)"
            className="w-full px-4 py-2.5 rounded-lg border border-soft-border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30" />
        </div>

        {/* Consents */}
        <div className="space-y-2">
          <label className="flex items-start gap-2 text-xs text-graphite/60 cursor-pointer">
            <input type="checkbox" checked={consents.marketing} onChange={e => setConsents(c => ({ ...c, marketing: e.target.checked }))} className="mt-0.5 accent-pulse-orange" />
            <span>Szeretnék hírleveleket kapni a Digitális TudásTér képzéseiről és tippekről.</span>
          </label>
          <label className="flex items-start gap-2 text-xs text-graphite/60 cursor-pointer">
            <input type="checkbox" checked={consents.sms} onChange={e => setConsents(c => ({ ...c, sms: e.target.checked }))} className="mt-0.5 accent-pulse-orange" />
            <span>Hozzájárulok, hogy a webinár emlékeztetőjét SMS-ben is megkapjam.</span>
          </label>
        </div>

        {error && <p className="text-sm text-red-500 font-semibold">{error}</p>}

        <button type="submit" disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl text-white font-bold text-sm transition-all hover:scale-[1.01] disabled:opacity-50"
          style={{ background: `linear-gradient(135deg, ${color.primary}, ${color.primary}dd)` }}>
          {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Jelentkezés...</> : <><Send className="w-4 h-4" /> Ingyenes jelentkezés</>}
        </button>

        <p className="text-xs text-graphite/40 text-center">A webinár ingyenes, fizetés nem szükséges.</p>
      </form>
    </div>
  );
}