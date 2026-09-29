import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';
import { getEventCategoryColor } from '../../lib/categoryColors';
import { formatEventDate, formatEventTime } from '../../data';

const MONTHS_HU = ['Január', 'Február', 'Március', 'Április', 'Május', 'Június', 'Július', 'Augusztus', 'Szeptember', 'Október', 'November', 'December'];
const DAYS_HU = ['Hé', 'Ke', 'Sze', 'Cs', 'Pé', 'Szo', 'Va'];

const MAX_EVENTS_PER_DAY = 3;

export default function HeroCalendar({ events }) {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDayEvents, setSelectedDayEvents] = useState(null);

  // Intelligent: if current month has no events, skip to next month that has events
  useEffect(() => {
    if (!events || events.length === 0) return;
    const hasInCurrent = events.some(e => {
      const d = new Date(e.date + 'T00:00:00');
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear && e.date >= today.toISOString().split('T')[0];
    });
    if (!hasInCurrent) {
      const next = events.find(e => e.date >= today.toISOString().split('T')[0]);
      if (next) {
        const d = new Date(next.date + 'T00:00:00');
        setCurrentMonth(d.getMonth());
        setCurrentYear(d.getFullYear());
      }
    }
  }, [events]);

  const goToPrevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
  };
  const goToNextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
  };

  // Events for current month
  const monthEvents = useMemo(() => {
    if (!events) return [];
    return events.filter(e => {
      const d = new Date(e.date + 'T00:00:00');
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });
  }, [events, currentMonth, currentYear]);

  // Build calendar grid
  const weeks = useMemo(() => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const offset = firstDay === 0 ? 6 : firstDay - 1;
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const grid = [];
    let dayCounter = 1 - offset;
    for (let w = 0; w < 6; w++) {
      const week = [];
      for (let d = 0; d < 7; d++) {
        if (dayCounter < 1 || dayCounter > daysInMonth) {
          week.push(null);
        } else {
          const dayStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(dayCounter).padStart(2, '0')}`;
          const dayEvts = monthEvents.filter(e => e.date === dayStr);
          week.push({ day: dayCounter, date: dayStr, events: dayEvts });
        }
        dayCounter++;
      }
      grid.push(week);
      if (dayCounter > daysInMonth + offset && w >= 4) break;
    }
    return grid;
  }, [currentMonth, currentYear, monthEvents]);

  const todayStr = today.toISOString().split('T')[0];

  // Count upcoming events this month
  const upcomingThisMonth = monthEvents.filter(e => e.date >= todayStr).length;

  return (
    <div className="w-full">
      {/* Header: month nav + summary */}
      <div className="flex items-center justify-between mb-3 sm:mb-4 gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: 'linear-gradient(135deg, rgba(255,122,26,0.2), rgba(124,58,237,0.2))' }}>
            <CalendarDays className="w-4 h-4 sm:w-5 sm:h-5 text-pulse-orange" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base md:text-lg font-black text-white leading-tight truncate">
              {MONTHS_HU[currentMonth]} {currentYear}
            </h3>
            <p className="text-[11px] sm:text-xs text-white/70 truncate">
              {upcomingThisMonth > 0
                ? `${upcomingThisMonth} közelgő esemény`
                : 'Nincs esemény ebben a hónapban'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button onClick={goToPrevMonth}
            className="p-1.5 sm:p-2 rounded-lg transition-all hover:scale-105"
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
            <ChevronLeft className="w-4 h-4 text-white/70" />
          </button>
          <button onClick={goToNextMonth}
            className="p-1.5 sm:p-2 rounded-lg transition-all hover:scale-105"
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
            <ChevronRight className="w-4 h-4 text-white/70" />
          </button>
        </div>
      </div>

      {/* Calendar - responsive grid, no horizontal scroll */}
      <div className="rounded-2xl overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)' }}>

          {/* Day headers */}
          <div className="grid grid-cols-7 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
            {DAYS_HU.map((day, i) => (
              <div key={i} className="text-center py-1.5 sm:py-2 text-[9px] sm:text-[11px] font-bold text-white/65 uppercase tracking-wide">
                {day}
              </div>
            ))}
          </div>

          {/* Weeks */}
          {weeks.map((week, wi) => (
            <div key={wi} className="grid grid-cols-7 border-b last:border-b-0"
              style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
              {week.map((cell, di) => {
                if (!cell) return <div key={di} className="min-h-[44px] sm:min-h-[64px] md:min-h-[88px]" style={{ background: 'rgba(255,255,255,0.015)' }} />;
                const isToday = cell.date === todayStr;
                const isPast = cell.date < todayStr;
                return (
                  <div key={di}
                    className={`min-h-[44px] sm:min-h-[64px] md:min-h-[88px] p-0.5 sm:p-1 md:p-1.5 border-r last:border-r-0 ${isPast ? 'opacity-40' : ''}`}
                    style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                    <div className={`text-[10px] sm:text-[11px] font-bold mb-0.5 sm:mb-1 ${isToday ? 'w-5 h-5 rounded-full flex items-center justify-center text-white' : 'text-white/70'}`}
                      style={isToday ? { background: 'linear-gradient(135deg, #FF7A1A, #C2410C)' } : {}}>
                      {cell.day}
                    </div>
                    <div className="space-y-0.5 hidden sm:block">
                      {cell.events.slice(0, MAX_EVENTS_PER_DAY).map((ev, ei) => {
                        const color = getEventCategoryColor(ev);
                        const type = ev.eventType || ev.event_type;
                        const title = ev.title || ev.courseInfo?.title || 'Esemény';
                        const detailsUrl = ev.detailsUrl || '#';
                        return (
                          <Link key={ei} to={detailsUrl}
                            className="block text-left px-1.5 py-0.5 rounded text-[10px] font-semibold truncate transition-all hover:scale-[1.03] hover:z-10 relative"
                            style={{ background: color.bg, color: color.light, borderLeft: `2px solid ${color.primary}` }}>
                            {type === 'webinar' && <span className="mr-0.5">📢</span>}
                            <span className="truncate">{title}</span>
                          </Link>
                        );
                      })}
                      {cell.events.length > MAX_EVENTS_PER_DAY && (
                        <button onClick={() => setSelectedDayEvents(cell)}
                          className="text-[10px] font-semibold text-white/70 hover:text-white/80 px-1 transition-colors">
                          +{cell.events.length - MAX_EVENTS_PER_DAY} további
                        </button>
                      )}
                    </div>
                    {/* Mobile: show event dots only, tap to expand */}
                    <div className="space-y-0.5 sm:hidden">
                      {cell.events.length > 0 && (
                        <button onClick={() => setSelectedDayEvents(cell)} className="flex flex-wrap gap-0.5">
                          {cell.events.slice(0, 3).map((ev, ei) => {
                            const color = getEventCategoryColor(ev);
                            return <span key={ei} className="w-1.5 h-1.5 rounded-full" style={{ background: color.primary }} />;
                          })}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

      {/* Day detail popup */}
      <AnimatePresence>
        {selectedDayEvents && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-3 rounded-xl p-3 sm:p-4"
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}>
            <div className="flex items-center justify-between mb-3 gap-2">
              <h4 className="font-bold text-white text-sm">{formatEventDate(selectedDayEvents.date)} eseményei</h4>
              <button onClick={() => setSelectedDayEvents(null)} className="text-xs text-white/70 hover:text-white shrink-0">Bezárás</button>
            </div>
            <div className="space-y-2">
              {selectedDayEvents.events.map((ev, i) => {
                const color = getEventCategoryColor(ev);
                const type = ev.eventType || ev.event_type;
                return (
                  <Link key={i} to={ev.detailsUrl || '#'}
                    className="flex items-center gap-3 p-2 rounded-lg transition-all hover:bg-white/8"
                    style={{ background: color.bg }}>
                    <div className="w-1 h-8 rounded-full shrink-0" style={{ background: color.primary }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate">{ev.title}</p>
                      <p className="text-xs text-white/60">
                        {ev.start_time && formatEventTime(ev.start_time)}
                        {type === 'webinar' ? ' • Díjmentes webinár' : ''}
                        {type === 'project_session' ? ' • A program része' : ''}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-1.5 mt-3 sm:mt-4 text-[10px] sm:text-[11px]">
        {[
          { label: 'AI', color: '#7C3AED' },
          { label: 'Canva', color: '#18BFD6' },
          { label: 'Google', color: '#10B981' },
          { label: 'Weboldal', color: '#FF7A1A' },
          { label: 'Webshop', color: '#F59E0B' },
          { label: 'Webinár', color: '#06B6D4' },
          { label: 'Kihívás', color: '#EC4899' },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1">
            <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full" style={{ background: item.color }} />
            <span className="text-white/65">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}