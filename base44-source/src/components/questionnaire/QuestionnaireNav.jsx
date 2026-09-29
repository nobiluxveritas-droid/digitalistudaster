import React from 'react';
import { ChevronLeft, ArrowRight, Send, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Navigációs gombok kérdőívekhez.
 * Első lépésnél nincs Vissza gomb (helyette opcionális link).
 * Utolsó lépésnél a Tovább gomb beküldi az űrlapot.
 */
export default function QuestionnaireNav({
  step,
  totalSteps,
  onBack,
  onNext,
  isSubmitting,
  isLast,
  submitLabel = 'Elküldöm a felmérést',
  backLink,
  backLinkLabel = 'Vissza',
  theme = 'light',
}) {
  const isDark = theme === 'dark';

  const backBtn = (
    <button
      type="button"
      onClick={onBack}
      className="flex items-center gap-1.5 px-4 sm:px-5 py-3 rounded-xl font-semibold text-sm transition-colors border"
      style={{
        color: isDark ? 'rgba(255,255,255,0.7)' : '#453B4D',
        borderColor: isDark ? 'rgba(255,255,255,0.15)' : '#E8DED3',
      }}
    >
      <ChevronLeft className="w-4 h-4" /> Vissza
    </button>
  );

  const backLinkEl = backLink ? (
    <Link
      to={backLink}
      className="flex items-center gap-1.5 px-4 sm:px-5 py-3 rounded-xl font-semibold text-sm transition-colors border"
      style={{
        color: isDark ? 'rgba(255,255,255,0.6)' : '#62576B',
        borderColor: isDark ? 'rgba(255,255,255,0.1)' : '#E8DED3',
      }}
    >
      <ChevronLeft className="w-4 h-4" /> {backLinkLabel}
    </Link>
  ) : null;

  return (
    <div className="flex items-center justify-between gap-3 mt-5">
      {step > 0 ? backBtn : (backLinkEl || <span />)}

      <button
        type="button"
        onClick={onNext}
        disabled={isSubmitting}
        className="flex-1 max-w-xs flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-black text-sm transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
        style={{
          background: 'linear-gradient(135deg, #FF7A1A, #C2410C)',
          boxShadow: '0 4px 20px rgba(255,122,26,0.35)',
        }}
      >
        {isSubmitting ? (
          <><Loader2 className="w-4 h-4 animate-spin" /> Küldés folyamatban...</>
        ) : isLast ? (
          <><Send className="w-4 h-4" /> {submitLabel}</>
        ) : (
          <>Tovább <ArrowRight className="w-4 h-4" /></>
        )}
      </button>
    </div>
  );
}