import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle, Loader2, ArrowRight } from 'lucide-react';
import { base44 } from '@/api/base44Client';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    setMessage('');
    try {
      const res = await base44.functions.invoke('subscribeNewsletter', { email, consent });
      if (res.data?.success) {
        setStatus('success');
        setMessage(res.data.message || 'Sikeres feliratkozás!');
        setEmail('');
        setConsent(false);
      } else {
        setStatus('error');
        setMessage(res.data?.error || 'Hiba történt.');
      }
    } catch (err) {
      setStatus('error');
      setMessage(err.response?.data?.error || 'Hiba történt a feliratkozás során.');
    }
  };

  if (status === 'success') {
    return (
      <div className="flex items-start gap-3 p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
        <CheckCircle className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-semibold text-white">Sikeres feliratkozás!</p>
          <p className="text-xs text-white/70 mt-0.5">Köszönjük, hamarosan érkeznek a híreink.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-dtt-purple to-dtt-purple-dark flex items-center justify-center shrink-0">
          <Mail className="w-4 h-4 text-white" />
        </div>
        <h4 className="font-bold text-sm text-white">Hírlevél</h4>
      </div>
      <p className="text-xs text-white/70 leading-relaxed mb-3">
        Iratkozz fel és értesülj elsőként új tanfolyamokról, kedvezményekről és digitális tippekről.
      </p>
      <form onSubmit={handleSubmit} className="space-y-2.5">
        <div className="relative">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="te@email.hu"
            required
            className="w-full bg-white/8 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-dtt-purple/60 focus:bg-white/12 transition-all"
          />
        </div>
        <label className="flex items-start gap-2 cursor-pointer group">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            required
            className="mt-0.5 w-4 h-4 rounded accent-dtt-purple cursor-pointer shrink-0"
          />
          <span className="text-[11px] text-white/65 leading-relaxed group-hover:text-white/60 transition-colors">
            Elolvastam és elfogadom az <Link to="/adatkezeles" className="text-dtt-purple/80 hover:text-dtt-purple underline">adatkezelési tájékoztatót</Link>.
          </span>
        </label>
        <button
          type="submit"
          disabled={status === 'loading' || !consent || !email}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ background: 'linear-gradient(135deg, #7C3AED, #6D28D9)' }}
        >
          {status === 'loading' ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Feliratkozás...</>
          ) : (
            <>Feliratkozás <ArrowRight className="w-4 h-4" /></>
          )}
        </button>
        {status === 'error' && (
          <p className="text-xs text-red-400 font-medium">{message}</p>
        )}
      </form>
    </div>
  );
}