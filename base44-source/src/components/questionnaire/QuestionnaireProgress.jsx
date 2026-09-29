import React from 'react';

/**
 * Folyamatjelző sáv kérdőívekhez.
 * Megmutatja az aktuális lépést és a lépés nevét.
 */
export default function QuestionnaireProgress({ steps, currentStep, theme = 'light' }) {
  const isDark = theme === 'dark';
  const activeColor = '#FF7A1A';
  const inactiveColor = isDark ? 'rgba(255,255,255,0.15)' : '#E8DED3';
  const currentStepData = steps[currentStep];

  return (
    <div className="mb-5">
      {/* Progress bar */}
      <div className="flex items-center gap-1.5 mb-2">
        {steps.map((s, i) => (
          <div
            key={i}
            className="flex-1 h-1.5 rounded-full transition-all duration-300"
            style={{ background: i <= currentStep ? activeColor : inactiveColor }}
            aria-hidden="true"
          />
        ))}
      </div>
      {/* Step label */}
      <div className="flex items-center justify-between">
        <p
          className="text-xs font-medium"
          style={{ color: isDark ? 'rgba(255,255,255,0.7)' : '#62576B' }}
          aria-live="polite"
        >
          {currentStep + 1}. lépés / {steps.length} ·{' '}
          <span style={{ color: isDark ? '#FFFFFF' : '#1A0D28', fontWeight: 700 }}>
            {currentStepData?.title}
          </span>
        </p>
        {currentStepData?.icon && (
          <span className="text-base" aria-hidden="true">{currentStepData.icon}</span>
        )}
      </div>
    </div>
  );
}