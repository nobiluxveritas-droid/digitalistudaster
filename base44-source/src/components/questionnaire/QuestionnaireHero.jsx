import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

/**
 * Kompakt, mobil-first hero szekció kérdőíves céloldalakhoz.
 * 360x640 és 390x844 képernyőn görgetés nélkül látható:
 * kategóriafelirat, főcím, ígéret, CTA gomb, bizalmi sor.
 */
export default function QuestionnaireHero({ category, title, intro, ctaLabel, trustLine, onCTAClick, theme = 'light' }) {
  const isDark = theme === 'dark';

  return (
    <section
      className="relative px-4 pt-6 pb-5 sm:pt-8 sm:pb-6"
      style={isDark
        ? { background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }
        : { background: 'linear-gradient(135deg, #FFF9F3 0%, #F5F0F8 100%)' }}
    >
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <p
            className="text-xs font-bold uppercase tracking-wider mb-2"
            style={{ color: '#F97316' }}
          >
            {category}
          </p>
          <h1
            className="text-2xl sm:text-3xl md:text-4xl font-black leading-tight mb-3"
            style={{ color: isDark ? '#FFFFFF' : '#1A0D28' }}
          >
            {title}
          </h1>
          <p
            className="text-sm sm:text-base leading-relaxed mb-4 max-w-xl"
            style={{ color: isDark ? 'rgba(255,255,255,0.7)' : '#453B4D' }}
          >
            {intro}
          </p>
          <button
            onClick={onCTAClick}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-white font-bold text-sm sm:text-base transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{
              background: 'linear-gradient(135deg, #FF7A1A, #C2410C)',
              boxShadow: '0 6px 20px rgba(255,122,26,0.35)',
            }}
          >
            {ctaLabel} <ArrowDown className="w-4 h-4" />
          </button>
          <p
            className="text-xs mt-3 leading-relaxed"
            style={{ color: isDark ? 'rgba(255,255,255,0.55)' : '#62576B' }}
          >
            {trustLine}
          </p>
        </motion.div>
      </div>
    </section>
  );
}