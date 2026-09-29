import React from 'react';
import { Clock, MapPin, ArrowRight, AlertCircle } from 'lucide-react';
import { getCoursePrice } from '../../lib/courseDataUpdated';

const formatDate = (dateStr) => {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('hu-HU', { month: 'short', day: 'numeric' });
};

export default function EventCard({ event, compact = false }) {
  if (!event) return null;

  const priceInfo = event.course_id ? getCoursePrice(event.course_id, event.date, event.format) : null;
  const isWebinar = event.event_type === 'webinar';
  const isProjectProgram = event.event_type === 'project_program';
  const isProjectSession = event.event_type === 'project_session';

  if (compact) {
    // Kompakt listanézet
    return (
      <div className="flex items-center gap-3 p-3 rounded-lg bg-white border border-soft-border hover:border-pulse-orange transition-all">
        <div className="text-sm font-bold text-graphite/60 min-w-[60px]">
          {formatDate(event.date)}
        </div>
        {event.start_time && (
          <div className="text-xs text-graphite/50 min-w-[50px]">
            {event.start_time.slice(0, 5)}
          </div>
        )}
        <div className="flex-1">
          <p className="font-semibold text-sm text-graphite">{event.title}</p>
          <div className="flex gap-2 flex-wrap mt-1">
            <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-graphite/60">
              {event.category}
            </span>
            {event.format && !isWebinar && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                {event.format === 'online' ? 'Online' : 'Személyes'}
              </span>
            )}
            {isProjectSession && (
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                A program része
              </span>
            )}
          </div>
        </div>
        {priceInfo && (
          <div className="text-right min-w-[80px] shrink-0">
            <div className="text-xs text-graphite/50">
              {priceInfo.hasIntro ? 'bevezető ár' : 'ár'}
            </div>
            <div className="font-bold text-sm text-graphite">
              {priceInfo.current.toLocaleString('hu-HU')} Ft
            </div>
          </div>
        )}
      </div>
    );
  }

  // Normál kártyanézet (kiemelt programok)
  return (
    <div className="rounded-2xl border border-soft-border overflow-hidden shadow-sm hover:shadow-lg transition-all bg-white">
      {/* Top accent */}
      <div className="h-1.5 bg-gradient-to-r from-pulse-orange to-deep-purple"></div>

      <div className="p-6">
        {/* Header */}
        <div className="mb-4">
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-secondary text-graphite/70">
            {event.category}
          </span>
          <h3 className="text-lg font-bold text-graphite mt-2">{event.title}</h3>
        </div>

        {/* Details */}
        <div className="space-y-2 mb-6 text-sm text-graphite/60">
          {event.date && (
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{formatDate(event.date)}</span>
              {event.start_time && <span>{event.start_time.slice(0, 5)}</span>}
            </div>
          )}
          {event.location && (
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>{event.location}</span>
            </div>
          )}
          {event.format && !isWebinar && (
            <div className="text-xs font-semibold">
              {event.format === 'online' ? '🌐 Online' : '👥 Személyes'}
            </div>
          )}
        </div>

        {/* Pricing */}
        {isWebinar ? (
          <div className="mb-6 p-3 rounded-lg bg-amber-50 border border-amber-200">
            <p className="text-sm font-semibold text-amber-900">💰 Díjmentes webinár</p>
          </div>
        ) : isProjectSession ? (
          <div className="mb-6 p-3 rounded-lg bg-blue-50 border border-blue-200">
            <p className="text-sm font-semibold text-blue-900">📌 A program része</p>
          </div>
        ) : priceInfo ? (
          <div className="mb-6">
            <div className="flex items-baseline gap-2">
              {priceInfo.hasIntro && (
                <span className="text-xs line-through text-graphite/50">
                  {priceInfo.normal.toLocaleString('hu-HU')} Ft
                </span>
              )}
              <span className="text-xl font-black text-graphite">
                {priceInfo.current.toLocaleString('hu-HU')} Ft
              </span>
            </div>
            {priceInfo.hasIntro && (
              <span className="text-xs font-semibold text-pulse-orange block mt-1">
                Bevezető ár 2026.09.30-ig
              </span>
            )}
            {priceInfo.hasEarlyBird && (
              <span className="text-xs font-semibold text-green-600 block mt-1">
                🔥 EarlyBird kedvezmény: -{priceInfo.earlyBirdDiscount}%
              </span>
            )}
          </div>
        ) : null}

        {/* No CTA buttons - interested users use the dedicated Interest Form Section below */}
      </div>
    </div>
  );
}