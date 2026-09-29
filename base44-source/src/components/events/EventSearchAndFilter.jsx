import React, { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';

export default function EventSearchAndFilter({ onFilterChange, onSearchChange }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState(new Set(['all']));

  const filters = [
    { id: 'all', label: 'Összes', icon: '📋' },
    { id: 'tanfolyam', label: 'Tanfolyam', icon: '📚' },
    { id: 'webinar', label: 'Webinárium', icon: '📢' },
    { id: 'kihivas', label: 'Kihívás', icon: '🎯' },
    { id: 'ai', label: 'AI', icon: '🤖' },
    { id: 'google', label: 'Google', icon: '🔍' },
    { id: 'canva', label: 'Canva', icon: '🎨' },
    { id: 'online', label: '🌐 Online', icon: '' },
    { id: 'szemelyes', label: '👥 Személyes', icon: '' },
  ];

  const handleFilterClick = (filterId) => {
    const newFilters = new Set(activeFilters);
    
    if (filterId === 'all') {
      if (newFilters.has('all') && newFilters.size === 1) {
        return; // Keep 'all' selected
      }
      newFilters.clear();
      newFilters.add('all');
    } else {
      newFilters.delete('all');
      if (newFilters.has(filterId)) {
        newFilters.delete(filterId);
      } else {
        newFilters.add(filterId);
      }
      
      if (newFilters.size === 0) {
        newFilters.add('all');
      }
    }
    
    setActiveFilters(newFilters);
    onFilterChange(Array.from(newFilters));
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
    onSearchChange(value);
  };

  return (
    <section className="py-12 px-4 bg-white border-b border-soft-border sticky top-16 lg:top-[70px] z-20">
      <div className="max-w-6xl mx-auto">
        {/* Search box */}
        <div className="mb-8 relative">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-graphite/40" />
          <input
            type="text"
            placeholder="Keress tanfolyam neve alapján..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-soft-border bg-warm-pearl text-graphite placeholder:text-graphite/50 focus:outline-none focus:border-pulse-orange focus:ring-2 focus:ring-pulse-orange/20 transition-all"
          />
          {searchTerm && (
            <button
              onClick={() => handleSearch('')}
              className="absolute right-4 top-3.5 text-graphite/40 hover:text-graphite">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Filters */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Filter className="w-4 h-4 text-graphite/60" />
            <span className="text-sm font-semibold text-graphite/70">Szűrők:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => handleFilterClick(filter.id)}
                className={`px-4 py-2.5 rounded-full font-semibold text-sm transition-all flex items-center gap-2 ${
                  activeFilters.has(filter.id)
                    ? 'text-white shadow-lg'
                    : 'text-graphite/70 bg-white border-2 border-soft-border hover:border-graphite/30'
                }`}
                style={activeFilters.has(filter.id) ? { background: 'linear-gradient(135deg, #FF7A1A, #FF6B00)' } : {}}>
                {filter.icon && <span>{filter.icon}</span>}
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}