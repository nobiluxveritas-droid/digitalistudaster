import React from 'react';

/**
 * Közös űrlapmező komponensek kérdőívekhez.
 * Támogatja: RadioGroup ( Egyéb opcióval), CheckboxGroup, TextInput, TextArea.
 * Minden mezőnek van label-e és aria attribútumai.
 */

export function RadioGroup({ options, value, onChange, allowOther = false, columns = 1, theme = 'light', name }) {
  const isDark = theme === 'dark';
  const isOtherSelected = allowOther && value && value.startsWith('Egyéb:');
  const otherText = isOtherSelected ? value.replace(/^Egyéb:\s*/, '') : '';

  const selectedColor = isDark
    ? { border: '#FF7A1A', bg: 'rgba(255,122,26,0.12)', text: '#FF7A1A' }
    : { border: '#FF7A1A', bg: 'rgba(255,122,26,0.08)', text: '#C2410C' };
  const defaultBorder = isDark ? 'rgba(255,255,255,0.15)' : '#E8DED3';
  const defaultText = isDark ? 'rgba(255,255,255,0.8)' : '#1A0D28';

  return (
    <div role="radiogroup" aria-label={name} className={columns === 2 ? 'grid sm:grid-cols-2 gap-2' : 'grid gap-2'}>
      {options.map(opt => {
        const selected = value === opt || (opt === 'Egyéb' && isOtherSelected);
        return (
          <label
            key={opt}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer transition-all text-sm font-medium ${selected ? '' : 'hover:border-pulse-orange/40'}`}
            style={{
              borderColor: selected ? selectedColor.border : defaultBorder,
              background: selected ? selectedColor.bg : 'transparent',
              color: selected ? selectedColor.text : defaultText,
            }}
          >
            <input
              type="radio"
              className="shrink-0"
              style={{ accentColor: '#FF7A1A' }}
              checked={selected}
              onChange={() => onChange(opt === 'Egyéb' ? 'Egyéb: ' : opt)}
            />
            {opt}
          </label>
        );
      })}
      {isOtherSelected && (
        <input
          type="text"
          value={otherText}
          onChange={e => onChange(`Egyéb: ${e.target.value}`)}
          placeholder="Írd le röviden..."
          autoFocus
          className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange transition-colors ${isDark ? 'text-white' : 'text-graphite'}`}
          style={{
            borderColor: '#FF7A1A',
            background: isDark ? 'rgba(255,255,255,0.08)' : '#FFFFFF',
          }}
        />
      )}
    </div>
  );
}

export function CheckboxGroup({ options, values, onChange, allowOther = false, columns = 1, theme = 'light', name }) {
  const isDark = theme === 'dark';
  const otherItem = values.find(v => v.startsWith('Egyéb:'));
  const otherText = otherItem ? otherItem.replace(/^Egyéb:\s*/, '') : '';

  const toggle = (opt) => {
    if (opt === 'Egyéb') {
      if (otherItem) {
        onChange(values.filter(v => !v.startsWith('Egyéb:')));
      } else {
        onChange([...values, 'Egyéb: ']);
      }
    } else {
      const next = values.includes(opt) ? values.filter(x => x !== opt) : [...values, opt];
      onChange(next);
    }
  };

  const selectedColor = isDark
    ? { border: '#FF7A1A', bg: 'rgba(255,122,26,0.12)', text: '#FF7A1A' }
    : { border: '#FF7A1A', bg: 'rgba(255,122,26,0.08)', text: '#C2410C' };
  const defaultBorder = isDark ? 'rgba(255,255,255,0.15)' : '#E8DED3';
  const defaultText = isDark ? 'rgba(255,255,255,0.8)' : '#1A0D28';

  return (
    <div role="group" aria-label={name} className={columns === 2 ? 'grid sm:grid-cols-2 gap-2' : 'grid gap-2'}>
      {options.map(opt => {
        const selected = opt === 'Egyéb' ? !!otherItem : values.includes(opt);
        return (
          <label
            key={opt}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border cursor-pointer transition-all text-sm font-medium ${selected ? '' : 'hover:border-pulse-orange/40'}`}
            style={{
              borderColor: selected ? selectedColor.border : defaultBorder,
              background: selected ? selectedColor.bg : 'transparent',
              color: selected ? selectedColor.text : defaultText,
            }}
          >
            <input
              type="checkbox"
              className="shrink-0"
              style={{ accentColor: '#FF7A1A' }}
              checked={selected}
              onChange={() => toggle(opt)}
            />
            {opt}
          </label>
        );
      })}
      {otherItem && (
        <input
          type="text"
          value={otherText}
          onChange={e => {
            const next = values.filter(v => !v.startsWith('Egyéb:'));
            next.push(`Egyéb: ${e.target.value}`);
            onChange(next);
          }}
          placeholder="Írd le röviden..."
          autoFocus
          className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange transition-colors ${isDark ? 'text-white' : 'text-graphite'}`}
          style={{
            borderColor: '#FF7A1A',
            background: isDark ? 'rgba(255,255,255,0.08)' : '#FFFFFF',
          }}
        />
      )}
    </div>
  );
}

export const inputCls = (hasError, theme = 'light') => {
  const border = hasError ? 'border-red-400' : (theme === 'dark' ? 'border-white/20' : 'border-soft-border');
  const text = theme === 'dark' ? 'text-white' : 'text-graphite';
  return `w-full px-4 py-3 rounded-xl border ${border} ${text} text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange transition-colors`;
};

export const textareaCls = (hasError, theme = 'light') => {
  const border = hasError ? 'border-red-400' : (theme === 'dark' ? 'border-white/20' : 'border-soft-border');
  const text = theme === 'dark' ? 'text-white' : 'text-graphite';
  return `w-full px-4 py-3 rounded-xl border ${border} ${text} text-sm focus:outline-none focus:ring-2 focus:ring-pulse-orange/30 focus:border-pulse-orange resize-none transition-colors`;
};

export function FieldLabel({ children, required, optional, theme = 'light' }) {
  const isDark = theme === 'dark';
  return (
    <label className="block text-sm font-semibold mb-1.5" style={{ color: isDark ? 'rgba(255,255,255,0.8)' : '#1A0D28' }}>
      {children}
      {required && <span className="text-red-500 ml-0.5">*</span>}
      {optional && <span className="text-xs font-normal ml-1" style={{ color: isDark ? 'rgba(255,255,255,0.5)' : '#62576B' }}>(opcionális)</span>}
    </label>
  );
}

export function ErrorMsg({ msg }) {
  if (!msg) return null;
  return <p data-error="true" className="text-xs text-red-500 mt-1">{msg}</p>;
}

export function Hint({ children, theme = 'light' }) {
  const isDark = theme === 'dark';
  return (
    <p className="text-xs mt-1 italic" style={{ color: isDark ? 'rgba(255,255,255,0.45)' : '#62576B' }}>
      {children}
    </p>
  );
}