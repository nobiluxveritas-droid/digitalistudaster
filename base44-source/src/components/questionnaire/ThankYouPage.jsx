import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Mail, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Közös köszönőoldal kérdőívek beküldése után.
 * Megmutatja az elküldött e-mail címet és lehetőséget ad a javításra.
 */
export default function ThankYouPage({
  email,
  title = 'Megérkezett a felmérésed',
  text = 'Átnézem a válaszaidat, és legfeljebb 2 munkanapon belül jelentkezem a következő lépéssel. Addig nincs további teendőd.',
  backLink = '/',
  backLabel = 'Vissza a főoldalra',
  theme = 'light',
}) {
  const isDark = theme === 'dark';
  const [showCorrectForm, setShowCorrectForm] = useState(false);
  const [correctedEmail, setCorrectedEmail] = useState('');
  const [correctState, setCorrectState] = useState('idle');

  // Automatikus görgetés a köszönőoldal tetejére
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  }, []);

  const handleCorrect = async () => {
    if (!correctedEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correctedEmail.trim())) {
      setCorrectState('error');
      return;
    }
    setCorrectState('sending');
    try {
      // Mailto link javítás - egyszerű és megbízható
      window.location.href = `mailto:info@digitalistudaster.hu?subject=Felmérés e-mail cím javítás&body=Az eredeti e-mail cím: ${encodeURIComponent(email)}%0D%0A%0D%0AHelyes e-mail cím: ${encodeURIComponent(correctedEmail)}`;
      setCorrectState('sent');
    } catch (e) {
      setCorrectState('error');
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={isDark
        ? { background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }
        : { background: '#FFF9F3' }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-lg w-full mx-auto text-center rounded-3xl p-8 sm:p-10"
        style={isDark
          ? { background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(16px)' }
          : { background: '#FFFFFF', border: '1px solid #E8DED3', boxShadow: '0 8px 32px rgba(26,13,40,0.08)' }}
      >
        <div
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-5"
          style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)' }}
        >
          <CheckCircle className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
        </div>
        <h1 className="text-xl sm:text-2xl font-black mb-3" style={{ color: isDark ? '#FFFFFF' : '#1A0D28' }}>
          {title}
        </h1>
        <p className="text-sm sm:text-base leading-relaxed mb-5" style={{ color: isDark ? 'rgba(255,255,255,0.7)' : '#453B4D' }}>
          {text}
        </p>

        {/* Elküldött e-mail cím megjelenítése */}
        <div
          className="rounded-2xl p-4 mb-5 flex items-center gap-3"
          style={isDark
            ? { background: 'rgba(255,122,26,0.08)', border: '1px solid rgba(255,122,26,0.2)' }
            : { background: 'rgba(255,122,26,0.06)', border: '1px solid rgba(255,122,26,0.2)' }}
        >
          <Mail className="w-5 h-5 text-pulse-orange shrink-0" />
          <div className="flex-1 text-left min-w-0">
            <p className="text-xs font-semibold mb-0.5" style={{ color: isDark ? 'rgba(255,255,255,0.5)' : '#62576B' }}>
              Erre az e-mail címre küldtük a visszaigazolást:
            </p>
            <p className="text-sm font-bold truncate" style={{ color: isDark ? '#FFFFFF' : '#1A0D28' }}>
              {email}
            </p>
          </div>
        </div>

        {/* E-mail javítás */}
        {!showCorrectForm ? (
          <button
            onClick={() => setShowCorrectForm(true)}
            className="text-sm text-pulse-orange font-medium hover:underline mb-5"
          >
            Elgépelted? Itt javíthatod
          </button>
        ) : (
          <div className="mb-5 text-left">
            <input
              type="email"
              value={correctedEmail}
              onChange={e => { setCorrectedEmail(e.target.value); setCorrectState('idle'); }}
              placeholder="Helyes e-mail cím"
              className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange transition-colors mb-2"
              style={{
                borderColor: correctState === 'error' ? '#F87171' : '#E8DED3',
                background: isDark ? 'rgba(255,255,255,0.08)' : '#FFFFFF',
                color: isDark ? '#FFFFFF' : '#1A0D28',
              }}
            />
            {correctState === 'error' && (
              <p className="text-xs text-red-500 mb-2">Kérlek, adj meg egy érvényes e-mail címet.</p>
            )}
            {correctState === 'sent' ? (
              <p className="text-xs text-green-600 mb-2">
                Megnyitottuk az e-mail klienst. Küldd el a javított címet, és frissítjük a felmérésedet.
              </p>
            ) : (
              <button
                onClick={handleCorrect}
                disabled={correctState === 'sending'}
                className="text-sm font-semibold text-white px-4 py-2 rounded-lg"
                style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)' }}
              >
                {correctState === 'sending' ? 'Küldés...' : 'Javítás küldése'}
              </button>
            )}
          </div>
        )}

        <Link
          to={backLink}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all"
          style={
            isDark
              ? { color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.2)' }
              : { color: '#FFFFFF', background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 4px 20px rgba(255,122,26,0.35)' }
          }
        >
          {backLabel} <ArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>
    </div>
  );
}