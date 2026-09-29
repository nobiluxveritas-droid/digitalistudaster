import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getEventTypeColor, getCategoryColor } from '../../lib/eventColors';

const WEEKDAYS = ['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'];
const MONTHS = [
  'Január', 'Február', 'március', 'április', 'május', 'június',
  'július', 'augusztus', 'szeptember', 'október', 'november', 'december',
];

export default function EventCalendar({ events, onSelectEvent }) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startWeekday = (firstDay.getDay() + 6) % 7; // Monday = 0
  const daysInMonth = lastDay.getDate();

  const eventsByDay = useMemo(() => {
    const map = {};
    events.forEach((ev) => {
      if (!ev.date) return;
      const d = new Date(ev.date);
      if (d.getFullYear() === year && d.getMonth() === month) {
        const day = d.getDate();
        if (!map[day]) map[day] = [];
        map[day].push(ev);
      }
    });
    return map;
  }, [events, year, month]);

  const today = new Date();
  const isToday = (day) =>
    today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;

  const cells = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const goToday = () => setCurrentDate(new Date());

  return (
    <div className="bg-white rounded-3xl border border-soft-border overflow-hidden shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-soft-border bg-sandstone/50">
        <div className="flex items-center gap-3">
          <button onClick={prevMonth}
            className="p-2 rounded-lg hover:bg-white transition-colors">
            <ChevronLeft className="w-4 h-4 text-graphite" />
          </button>
          <h3 className="text-lg font-black text-graphite capitalize">
            {MONTHS[month]} {year}
          </h3>
          <button onClick={nextMonth}
            className="p-2 rounded-lg hover:bg-white transition-colors">
            <ChevronRight className="w-4 h-4 text-graphite" />
          </button>
        </div>
        <button onClick={goToday}
          className="text-xs font-semibold text-pulse-orange hover:underline">
          Ma
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 border-b border-soft-border">
        {WEEKDAYS.map((wd, i) => (
          <div key={i} className={`text-center py-2 text-xs font-bold ${i >= 5 ? 'text-graphite/40' : 'text-graphite/60'}`}>
            {wd}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7">
        {cells.map((day, i) => {
          if (day === null) {
            return <div key={i} className="min-h-[70px] md:min-h-[90px] bg-sandstone/30 border-r border-b border-soft-border/50" />;
          }
          const dayEvents = eventsByDay[day] || [];
          const todayHighlight = isToday(day);

          return (
            <div key={i}
              className={`min-h-[70px] md:min-h-[90px] p-1 border-r border-b border-soft-border/50 ${
                todayHighlight ? 'bg-light-orange/30' : 'hover:bg-sandstone/30'
              } transition-colors`}>
              <div className={`text-xs font-bold mb-1 ${todayHighlight ? 'text-pulse-orange' : 'text-graphite/50'}`}>
                {day}
              </div>
              <div className="space-y-0.5">
                {dayEvents.slice(0, 3).map((ev, idx) => {
                  const typeColor = getEventTypeColor(ev.event_type);
                  return (
                    <button key={idx}
                      onClick={() => onSelectEvent?.(ev)}
                      className="block w-full text-left">
                      <div className="flex items-center gap-1 px-1 py-0.5 rounded text-[10px] font-semibold truncate transition-opacity hover:opacity-80"
                        style={{ background: typeColor.bg, color: typeColor.text, borderLeft: `2px solid ${typeColor.primary}` }}>
                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: typeColor.dot }} />
                        <span className="truncate">{ev.short_title || ev.title}</span>
                      </div>
                    </button>
                  );
                })}
                {dayEvents.length > 3 && (
                  <div className="text-[10px] text-graphite/40 px-1">+{dayEvents.length - 3} további</div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}