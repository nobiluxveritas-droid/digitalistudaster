import React from 'react';
import { Filter } from 'lucide-react';

const FILTER_OPTIONS = [
  { slug: 'all', label: 'Összes' },
  { slug: 'single_course', label: 'Tanfolyamok' },
  { slug: 'webinar', label: 'Webináriumok' },
  { slug: 'project_program', label: 'Projektprogramok' },
  { slug: 'ai-kepzesek', label: 'AI' },
  { slug: 'google-tanfolyamok', label: 'Google' },
  { slug: 'canva-kepzesek', label: 'Canva' },
  { slug: 'weboldal-kihivas', label: 'Weboldal Kihívás' },
  { slug: 'webshop-kihivas', label: 'Webshop Kihívás' },
  { slug: 'online', label: '🌐 Online' },
  { slug: 'personal', label: '👥 Személyes' },
];

export default function EventsFilterBar({ activeFilter, onChange }) {
  return (
    <div className="sticky top-16 lg:top-[70px] z-20 bg-white/95 backdrop-blur-sm border-b border-soft-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4">
          <Filter className="w-4 h-4 text-graphite/60 shrink-0" />
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option.slug}
              onClick={() => onChange(option.slug)}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-all shrink-0 ${
                activeFilter === option.slug
                  ? 'bg-gradient-to-r from-pulse-orange to-pulse-orange/80 text-white shadow-md'
                  : 'bg-white text-graphite/70 border border-soft-border hover:border-graphite/30 hover:text-graphite'
              }`}>
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}