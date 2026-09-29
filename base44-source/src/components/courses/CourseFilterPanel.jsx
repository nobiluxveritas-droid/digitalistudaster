import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, X, ChevronDown, SlidersHorizontal, Monitor, Wallet, Clock,
  TrendingUp, Users, Sparkles, ShoppingCart, Globe, Briefcase, Star,
  Play, Video, Filter, ArrowUpDown, Check, Palette,
} from 'lucide-react';
import FilterGroupCard from './filter/FilterGroupCard';

// ─── GYORSSZŰRŐK ──────────────────────────────────────────
const QUICK_FILTERS = [
  { id: 'ai', group: 'course', label: 'AI képzések', icon: Sparkles },
  { id: 'google', group: 'course', label: 'Google', icon: Search },
  { id: 'canva', group: 'course', label: 'Canva', icon: Palette },
  { id: 'webshop-kihivas', group: 'course', label: 'Webshop Kihívás', icon: ShoppingCart },
  { id: 'weboldal-kihivas', group: 'course', label: 'Weboldal Kihívás', icon: Globe },
  { id: 'vallalkozoi-alapok', group: 'course', label: 'Vállalkozói Alapok', icon: Briefcase },
  { id: 'kezdő', group: 'level', label: 'Kezdőknek', icon: Star },
  { id: 'online', group: 'format', label: 'Online', icon: Monitor },
  { id: 'visszanezheto', group: 'format', label: 'Visszanézhető', icon: Play },
  { id: 'ingyenes', group: 'price', label: 'Ingyenes', icon: Video },
];

// ─── HALADÓ SZŰRŐCSOPORTOK ────────────────────────────────
const FILTER_GROUPS = [
  {
    id: 'format',
    label: 'Képzési forma',
    icon: Monitor,
    options: [
      { id: 'online', label: 'Online' },
      { id: 'szemelyes', label: 'Személyes' },
      { id: 'hibrid', label: 'Hibrid' },
      { id: 'visszanezheto', label: 'Visszanézhető' },
      { id: 'projektprogram', label: 'Projektprogram' },
      { id: 'webinar', label: 'Webinár' },
    ],
  },
  {
    id: 'price',
    label: 'Ár',
    icon: Wallet,
    options: [
      { id: 'ingyenes', label: 'Díjmentes' },
      { id: 'under-15000', label: '15.000 Ft alatt' },
      { id: '15000-50000', label: '15.000 - 50.000 Ft' },
      { id: '50000-100000', label: '50.000 - 100.000 Ft' },
      { id: '100000-250000', label: '100.000 - 250.000 Ft' },
      { id: 'over-250000', label: '250.000 Ft felett' },
      { id: 'egyedi', label: 'Egyedi ajánlat' },
    ],
  },
  {
    id: 'duration',
    label: 'Időtartam',
    icon: Clock,
    options: [
      { id: '1-3 óra', label: '1-3 óra' },
      { id: '4-8 óra', label: '4-8 óra' },
      { id: '9-12 óra', label: '9-12 óra' },
      { id: '2 alkalmas', label: '2 alkalmas' },
      { id: 'Többalkalmas', label: 'Többalkalmas' },
      { id: 'Projektprogram', label: 'Projektprogram' },
    ],
  },
  {
    id: 'level',
    label: 'Tudásszint',
    icon: TrendingUp,
    options: [
      { id: 'kezdő', label: 'Kezdő' },
      { id: 'haladó', label: 'Haladó' },
      { id: 'pro', label: 'Pro' },
      { id: 'céges', label: 'Céges' },
      { id: 'vállalkozó', label: 'Vállalkozóknak ajánlott' },
    ],
  },
  {
    id: 'business',
    label: 'Kinek ajánlott?',
    icon: Users,
    options: [
      { id: 'kezdőknek', label: 'Kezdőknek' },
      { id: 'újrakezdőknek', label: 'Újrakezdőknek' },
      { id: 'vállalkozóknak', label: 'Vállalkozóknak' },
      { id: 'cégeknek', label: 'Cégeknek' },
      { id: 'magánszemélyeknek', label: 'Magánszemélyeknek' },
      { id: 'idősebbeknek', label: 'Idősebbeknek' },
    ],
  },
];

// ─── RENDEZÉSI OPCIÓK ─────────────────────────────────────
const SORT_OPTIONS = [
  { id: 'default', label: 'Ajánlott' },
  { id: 'popular', label: 'Legnépszerűbb' },
  { id: 'price-asc', label: 'Ár szerint növekvő' },
  { id: 'price-desc', label: 'Ár szerint csökkenő' },
  { id: 'earliest', label: 'Leghamarabb indul' },
  { id: 'newest', label: 'Újdonságok' },
];

export default function CourseFilterPanel({ onFilterChange, onSearchChange, onSortChange, resultCount }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState({});
  const [sortBy, setSortBy] = useState('default');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);

  // ─── HANDLERS ──────────────────────────────────────────
  const handleFilterToggle = (group, optionId) => {
    const newFilters = { ...activeFilters };
    const newSet = new Set(newFilters[group] || []);
    if (newSet.has(optionId)) newSet.delete(optionId);
    else newSet.add(optionId);
    if (newSet.size === 0) delete newFilters[group];
    else newFilters[group] = newSet;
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
    setSortOpen(false);
  };

  const clearAll = () => {
    setActiveFilters({});
    setSearchTerm('');
    onFilterChange({});
    onSearchChange('');
  };

  const removeFilter = (group, optionId) => {
    const newFilters = { ...activeFilters };
    const newSet = new Set(newFilters[group] || []);
    newSet.delete(optionId);
    if (newSet.size === 0) delete newFilters[group];
    else newFilters[group] = newSet;
    setActiveFilters(newFilters);
    onFilterChange(newFilters);
  };

  const activeFilterCount = Object.values(activeFilters).reduce((sum, set) => sum + set.size, 0);

  // Aktív szűrők lapos listája a megjelenítéshez
  const activeFilterList = [];
  Object.entries(activeFilters).forEach(([group, set]) => {
    const groupConfig = FILTER_GROUPS.find((g) => g.id === group);
    set.forEach((optionId) => {
      const option = groupConfig?.options.find((o) => o.id === optionId);
      if (option) activeFilterList.push({ group, optionId, label: option.label });
    });
  });

  const isQuickFilterActive = (qf) => activeFilters[qf.group]?.has(qf.id);

  // ─── GYORSSZŰRŐ SÁV ────────────────────────────────────
  const QuickFilterBar = () => (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-1 px-1">
      {QUICK_FILTERS.map((qf) => {
        const Icon = qf.icon;
        const isActive = isQuickFilterActive(qf);
        return (
          <button
            key={`${qf.group}-${qf.id}`}
            onClick={() => handleFilterToggle(qf.group, qf.id)}
            className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all shrink-0 ${
              isActive
                ? 'text-white shadow-md'
                : 'bg-white text-graphite/70 border border-soft-border hover:border-purple-300 hover:bg-purple-50/50'
            }`}
            style={isActive ? { background: 'linear-gradient(135deg, #FF7A1A, #7C3AED)' } : {}}
          >
            <Icon className="w-4 h-4" />
            {qf.label}
          </button>
        );
      })}
    </div>
  );

  // ─── HALADÓ SZŰRŐK TARTALOM ─────────────────────────────
  const AdvancedFilters = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {FILTER_GROUPS.map((group) => (
        <FilterGroupCard
          key={group.id}
          group={group}
          activeFilters={activeFilters}
          onToggle={handleFilterToggle}
        />
      ))}
    </div>
  );

  // ─── AKTÍV SZŰRŐK SÁV ───────────────────────────────────
  const ActiveFiltersBar = () => {
    if (activeFilterCount === 0 && !searchTerm) return null;
    return (
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="text-xs font-bold text-graphite/50 uppercase tracking-wide">Aktív szűrők:</span>
        {searchTerm && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
            style={{ background: 'rgba(124, 58, 237, 0.1)', color: '#6D28D9' }}>
            &ldquo;{searchTerm}&rdquo;
            <button onClick={() => handleSearch('')}><X className="w-3 h-3" /></button>
          </span>
        )}
        {activeFilterList.map((f, i) => (
          <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
            style={{ background: 'rgba(124, 58, 237, 0.1)', color: '#6D28D9' }}>
            {f.label}
            <button onClick={() => removeFilter(f.group, f.optionId)}><X className="w-3 h-3" /></button>
          </span>
        ))}
        <button onClick={clearAll} className="text-xs font-semibold text-pulse-orange hover:underline ml-1">
          Összes törlése
        </button>
      </div>
    );
  };

  // ─── TALÁLATI INFORMÁCIÓ + RENDEZÉS ─────────────────────
  const ResultInfoBar = () => (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-2">
        <span className="text-sm text-graphite">
          <strong className="font-black">{resultCount}</strong>
          <span className="text-graphite/60"> találat</span>
          {activeFilterCount > 0 && (
            <span className="text-graphite/40 text-xs ml-1">a kiválasztott szűrők alapján</span>
          )}
        </span>
      </div>
      {/* Rendezés dropdown */}
      <div className="relative">
        <button
          onClick={() => setSortOpen(!sortOpen)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-soft-border bg-white text-sm font-semibold text-graphite hover:border-purple-300 transition-colors"
        >
          <ArrowUpDown className="w-4 h-4 text-graphite/50" />
          {SORT_OPTIONS.find((o) => o.id === sortBy)?.label || 'Rendezés'}
          <ChevronDown className={`w-4 h-4 transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
        </button>
        {sortOpen && (
          <>
            <div className="fixed inset-0 z-10" onClick={() => setSortOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute right-0 top-full mt-1 w-52 bg-white rounded-xl border border-soft-border shadow-xl overflow-hidden z-20"
            >
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleSort(opt.id)}
                  className={`w-full text-left px-3 py-2.5 text-sm font-medium hover:bg-warm-pearl transition-colors flex items-center justify-between ${
                    sortBy === opt.id ? 'text-pulse-orange bg-orange-50/50' : 'text-graphite/70'
                  }`}
                >
                  {opt.label}
                  {sortBy === opt.id && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </div>
    </div>
  );

  return (
    <>
      <section className="py-8 px-4 bg-white border-b border-soft-border">
        <div className="max-w-7xl mx-auto">
          {/* ─── KERESŐMEZŐ ─────────────────────────────── */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-graphite/40" />
            <input
              type="text"
              placeholder="Milyen képzést keresel?"
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-12 pr-24 py-3.5 rounded-2xl border-2 border-soft-border bg-warm-pearl/50 text-graphite placeholder:text-graphite/50 focus:outline-none focus:border-purple-400 focus:ring-4 focus:ring-purple-100 transition-all text-sm"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
              {searchTerm && (
                <button onClick={() => handleSearch('')} className="text-graphite/40 hover:text-graphite p-1">
                  <X className="w-4 h-4" />
                </button>
              )}
              {/* Mobil szűrő gomb */}
              <button
                onClick={() => setMobileDrawerOpen(true)}
                className="md:hidden flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold transition-colors"
                style={{ background: 'rgba(124, 58, 237, 0.1)', color: '#6D28D9' }}
              >
                <Filter className="w-3.5 h-3.5" />
                Szűrők
                {activeFilterCount > 0 && (
                  <span className="bg-pulse-orange text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px]">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* ─── SEGÍTŐ SZÖVEG ──────────────────────────── */}
          <p className="text-xs text-graphite/50 mb-3 text-center">
            Válassz kategóriát, vagy szűkítsd a találatokat az igényeid szerint.
          </p>

          {/* ─── GYORSSZŰRŐ SÁV ────────────────────────── */}
          <QuickFilterBar />

          {/* ─── HALADÓ SZŰRŐK (DESKTOP) ────────────────── */}
          <div className="hidden md:block mt-6">
            <div className="flex items-center gap-3 mb-3">
              <SlidersHorizontal className="w-4 h-4 text-graphite/40" />
              <span className="text-sm font-bold text-graphite/60">További szűrők</span>
              <div className="flex-1 h-px bg-soft-border" />
            </div>
            <AdvancedFilters />
          </div>

          {/* ─── AKTÍV SZŰRŐK + TALÁLATI INFORMÁCIÓ ─────── */}
          <div className="mt-6 pt-6 border-t border-soft-border">
            <ActiveFiltersBar />
            <ResultInfoBar />
          </div>
        </div>
      </section>

      {/* ─── MOBIL SZŰRŐ DRAWER ─────────────────────────── */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileDrawerOpen(false)}
              className="md:hidden fixed inset-0 bg-black/40 z-50"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="md:hidden fixed top-0 right-0 bottom-0 w-[88%] max-w-sm bg-warm-pearl z-50 flex flex-col"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between p-4 border-b border-soft-border bg-white">
                <h3 className="font-bold text-graphite flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4" /> Szűrők
                </h3>
                <button onClick={() => setMobileDrawerOpen(false)} className="text-graphite/60 hover:text-graphite">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer content */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                <AdvancedFilters />
              </div>

              {/* Drawer footer */}
              <div className="p-4 border-t border-soft-border bg-white space-y-2">
                <button
                  onClick={() => setMobileDrawerOpen(false)}
                  className="w-full py-3 rounded-xl text-white font-bold text-sm transition-all hover:scale-[1.02]"
                  style={{ background: 'linear-gradient(135deg, #FF7A1A, #7C3AED)' }}
                >
                  Szűrés alkalmazása ({resultCount} találat)
                </button>
                <button
                  onClick={clearAll}
                  className="w-full py-2.5 rounded-xl border border-soft-border text-graphite/70 font-semibold text-sm hover:bg-warm-pearl transition-colors"
                >
                  Szűrők törlése
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}