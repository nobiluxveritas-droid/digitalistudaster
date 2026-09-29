import React, { useState } from 'react';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';

const FILTER_GROUPS = [
  {
    id: 'date',
    label: 'Dátum',
    options: [
      { id: 'legkozelebbi', label: 'Legközelebbi indulás' },
      { id: 'ezen_a_heten', label: 'Ezen a héten' },
      { id: 'ebben_a_honapban', label: 'Ebben a hónapban' },
      { id: 'kovetkezo_honap', label: 'Következő hónapban' },
    ],
  },
  {
    id: 'course',
    label: 'Tanfolyam',
    options: [
      { id: 'ai', label: 'AI' },
      { id: 'google', label: 'Google' },
      { id: 'canva', label: 'Canva' },
      { id: 'weboldal-kihivas', label: 'Weboldal Kihívás' },
      { id: 'webshop-kihivas', label: 'Webshop Kihívás' },
      { id: 'okostelefon', label: 'Okostelefon / Számítógép' },
    ],
  },
  {
    id: 'format',
    label: 'Képzési forma',
    options: [
      { id: 'online', label: '🌐 Online' },
      { id: 'szemelyes', label: '👥 Személyes' },
    ],
  },
  {
    id: 'price',
    label: 'Ár',
    options: [
      { id: 'ingyenes', label: 'Ingyenes' },
      { id: 'under-10000', label: '10 000 Ft alatt' },
      { id: '10000-25000', label: '10 000 - 25 000 Ft' },
      { id: '25000-50000', label: '25 000 - 50 000 Ft' },
      { id: 'over-50000', label: '50 000 Ft felett' },
    ],
  },
  {
    id: 'duration',
    label: 'Időtartam',
    options: [
      { id: '1-2 óra', label: '1-2 óra' },
      { id: 'fél nap', label: 'Fél nap' },
      { id: '1 nap', label: '1 nap' },
      { id: 'többnapos', label: 'Többnapos' },
    ],
  },
  {
    id: 'level',
    label: 'Szint',
    options: [
      { id: 'kezdő', label: 'Kezdő' },
      { id: 'haladó', label: 'Haladó' },
      { id: 'pro', label: 'Pro' },
    ],
  },
  {
    id: 'business',
    label: 'Vállalkozóknak',
    options: [
      { id: 'business-yes', label: 'Igen' },
      { id: 'business-no', label: 'Nem' },
    ],
  },
];

const SORT_OPTIONS = [
  { id: 'date-asc', label: 'Legközelebbi elöl' },
  { id: 'price-asc', label: 'Ár szerint növekvő' },
  { id: 'price-desc', label: 'Ár szerint csökkenő' },
  { id: 'level-kezdő', label: 'Kezdő képzések elöl' },
  { id: 'level-pro', label: 'Pro képzések elöl' },
  { id: 'duration-asc', label: 'Legrövidebb időtartam' },
];

export default function ModernFilterPanel({ onFilterChange, onSearchChange, onSortChange, resultCount }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState({});
  const [sortBy, setSortBy] = useState('date-asc');
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleFilterClick = (group, optionId) => {
    const newFilters = { ...activeFilters };
    if (!newFilters[group]) newFilters[group] = new Set();
    
    if (newFilters[group].has(optionId)) {
      newFilters[group].delete(optionId);
    } else {
      newFilters[group].add(optionId);
    }
    
    if (newFilters[group].size === 0) delete newFilters[group];
    
    setActiveFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
    onSearchChange(value);
  };

  const handleSort = (value) => {
    setSortBy(value);
    onSortChange(value);
  };

  const clearAll = () => {
    setActiveFilters({});
    setSearchTerm('');
    onFilterChange({});
    onSearchChange('');
  };

  const activeFilterCount = Object.values(activeFilters).reduce((sum, set) => sum + set.size, 0);

  const FilterContent = () => (
    <div className="space-y-5">
      {FILTER_GROUPS.map((group) => (
        <div key={group.id}>
          <h4 className="text-sm font-bold text-graphite mb-2.5">{group.label}</h4>
          <div className="flex flex-wrap gap-1.5">
            {group.options.map((option) => {
              const isActive = activeFilters[group.id]?.has(option.id);
              return (
                <button
                  key={option.id}
                  onClick={() => handleFilterClick(group.id, option.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'text-white shadow-md'
                      : 'bg-warm-pearl text-graphite/70 border border-soft-border hover:border-graphite/30'
                  }`}
                  style={isActive ? { background: 'linear-gradient(135deg, #FF7A1A, #FF6B00)' } : {}}>
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <section className="py-8 px-4 bg-white border-b border-soft-border">
      <div className="max-w-6xl mx-auto">
        {/* Search bar */}
        <div className="mb-6 relative">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-graphite/40" />
          <input
            type="text"
            placeholder="Milyen képzést keresel?"
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-soft-border bg-warm-pearl text-graphite placeholder:text-graphite/50 focus:outline-none focus:border-pulse-orange focus:ring-2 focus:ring-pulse-orange/20 transition-all"
          />
          {searchTerm && (
            <button onClick={() => handleSearch('')} className="absolute right-4 top-3.5 text-graphite/40 hover:text-graphite">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Desktop: filter panel + sort */}
        <div className="hidden md:block">
          <FilterContent />
        </div>

        {/* Mobile: toggle button */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl border-2 border-soft-border bg-warm-pearl font-semibold text-graphite">
            <span className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4" />
              Szűrők megnyitása
              {activeFilterCount > 0 && (
                <span className="bg-pulse-orange text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {activeFilterCount}
                </span>
              )}
            </span>
            <ChevronDown className={`w-5 h-5 transition-transform ${mobileOpen ? 'rotate-180' : ''}`} />
          </button>
          {mobileOpen && (
            <div className="mt-4 p-4 bg-warm-pearl rounded-xl border border-soft-border">
              <FilterContent />
            </div>
          )}
        </div>

        {/* Sort + result count + clear */}
        <div className="flex flex-wrap items-center justify-between gap-3 mt-6 pt-6 border-t border-soft-border">
          <div className="flex items-center gap-3">
            <span className="text-sm text-graphite/60">
              <strong className="text-graphite">{resultCount}</strong> találat
            </span>
            {activeFilterCount > 0 && (
              <button onClick={clearAll}
                className="text-sm text-pulse-orange font-semibold hover:underline">
                Szűrők törlése ({activeFilterCount})
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-graphite/60">Rendezés:</span>
            <select
              value={sortBy}
              onChange={(e) => handleSort(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-soft-border bg-white text-sm font-semibold text-graphite focus:outline-none focus:border-pulse-orange">
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </section>
  );
}