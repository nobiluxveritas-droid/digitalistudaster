import React from 'react';

/**
 * Egy szűrőcsoport kártya - ikonnal, címmel és opció chipekkel.
 * Asztali nézetben és mobil drawer-ben is használható.
 */
export default function FilterGroupCard({ group, activeFilters, onToggle }) {
  const Icon = group.icon;
  return (
    <div className="rounded-2xl bg-gradient-to-b from-white to-warm-pearl/30 border border-soft-border p-4 transition-all hover:border-purple-200">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: 'rgba(124, 58, 237, 0.08)' }}>
          <Icon className="w-4 h-4" style={{ color: '#7C3AED' }} />
        </div>
        <h4 className="text-sm font-bold text-graphite">{group.label}</h4>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {group.options.map((option) => {
          const isActive = activeFilters?.[group.id]?.has(option.id);
          return (
            <button
              key={option.id}
              onClick={() => onToggle(group.id, option.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                isActive
                  ? 'text-white shadow-sm'
                  : 'bg-white/80 text-graphite/70 border border-soft-border/60 hover:bg-purple-50/50 hover:border-purple-200'
              }`}
              style={isActive ? { background: 'linear-gradient(135deg, #7C3AED, #6D28D9)' } : {}}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}