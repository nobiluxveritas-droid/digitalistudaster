import React from 'react';
import { Clock, MapPin, ArrowRight } from 'lucide-react';
import { getCoursePrice } from '../../lib/courseDataUpdated';

const formatDate = (dateStr) => {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' });
};

const CATEGORY_COLORS = {
  'Tanfolyam': { bg: '#6B35D8', text: '#fff' },
  'Webinárium': { bg: '#FF7A1A', text: '#fff' },
  'Projektprogram': { bg: '#3B1E54', text: '#fff' },
  'AI képzések': { bg: '#7C3AED', text: '#fff' },
  'Google tanfolyamok': { bg: '#4285F4', text: '#fff' },
  'Canva képzések': { bg: '#18BFD6', text: '#fff' },
  'Weboldal Kihívás': { bg: '#FF7A1A', text: '#fff' },
  'Webshop Kihívás': { bg: '#26313D', text: '#fff' },
  'Vállalkozói Digitális Alapok': { bg: '#D7B66A', text: '#000' },
};

export default function ModernEventCard({ event }) {
  if (!event) return null;

  const priceInfo = event.course_id ? getCoursePrice(event.course_id, event.date, event.format) : null;
  const categoryColors = CATEGORY_COLORS[event.category] || { bg: '#6B35D8', text: '#fff' };
  
  const getEventTypeLabel = () => {
    if (event.event_type === 'webinar') return 'Webinárium';
    if (event.event_type === 'project_program') return 'Projektprogram';
    return 'Tanfolyam';
  };

  const getPriceDisplay = () => {
    if (event.event_type === 'webinar') return 'Ingyenes';
    if (!priceInfo) return 'Ár hamarosan';
    return `${priceInfo.current.toLocaleString('hu-HU')} Ft`;
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return '';
    return timeStr.slice(0, 5);
  };

  return (
    <div className="bg-white rounded-2xl border border-soft-border overflow-hidden shadow-sm hover:shadow-lg transition-all">
      {/* Top accent bar */}
      <div className="h-1.5 w-full" style={{ background: categoryColors.bg }} />

      <div className="p-6">
        {/* Date & Time Block */}
        <div className="flex items-start gap-4 mb-4">
          <div className="flex flex-col items-center justify-center px-3 py-2 rounded-lg" style={{ background: `${categoryColors.bg}15` }}>
            <span className="text-xs font-bold text-graphite/70">
              {formatDate(event.date).split(' ')[0]}
            </span>
            <span className="text-lg font-black" style={{ color: categoryColors.bg }}>
              {formatDate(event.date).split(' ')[1]}
            </span>
            {event.start_time && (
              <span className="text-xs font-bold text-graphite/50 mt-1">
                {formatTime(event.start_time)}
              </span>
            )}
          </div>

          {/* Event type & format badges */}
          <div className="flex-1 flex flex-wrap gap-2 items-start">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full text-white" style={{ background: categoryColors.bg }}>
              {getEventTypeLabel()}
            </span>
            {event.format && event.event_type !== 'webinar' && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full" style={{ background: event.format === 'online' ? '#EFF6FF' : '#F0FDF4', color: event.format === 'online' ? '#1E40AF' : '#166534' }}>
                {event.format === 'online' ? '🌐 Online' : '👥 Személyes'}
              </span>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-graphite mb-3 line-clamp-2">
          {event.title}
        </h3>

        {/* Category */}
        <p className="text-sm text-graphite/60 mb-3 line-clamp-2">
          {event.category}
        </p>

        {/* Description if available */}
        {event.description && (
          <p className="text-sm text-graphite/70 mb-4 line-clamp-2 leading-relaxed">
            {event.description}
          </p>
        )}

        {/* Location if available */}
        {event.location && event.event_type !== 'webinar' && (
          <div className="flex items-center gap-2 text-sm text-graphite/60 mb-4">
            <MapPin className="w-4 h-4" />
            <span>{event.location}</span>
          </div>
        )}

        {/* Divider */}
        <div className="my-4 h-px bg-soft-border" />

        {/* Price */}
        <div className="mb-4">
          <div className="text-sm text-graphite/60 mb-1">Ár</div>
          <div className="text-2xl font-black text-graphite">
            {getPriceDisplay()}
          </div>
        </div>

        {/* CTAs */}
        <div className="flex gap-3">
          <a href={event.signup_link || '#'} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-white font-bold bg-gradient-to-r from-pulse-orange to-pulse-orange/80 hover:shadow-lg transition-all">
            Jelentkezem
            <ArrowRight className="w-4 h-4" />
          </a>
          <button className="flex-1 px-4 py-3 rounded-lg font-bold border-2 border-soft-border text-graphite hover:bg-warm-pearl transition-all">
            Részletek
          </button>
        </div>
      </div>
    </div>
  );
}