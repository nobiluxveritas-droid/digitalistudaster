import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { formatEventDate } from '../../data';

const MONTHS_HU = ['Január', 'Február', 'Március', 'Április', 'Május', 'Június', 'Július', 'Augusztus', 'Szeptember', 'Október', 'November', 'December'];
const DAYS_HU = ['H', 'K', 'Sze', 'Cs', 'P', 'Szo', 'V'];

const CATEGORY_COLORS = {
  'AI képzések': '#6B35D8',
  'Canva képzések': '#18BFD6',
  'Google tanfolyamok': '#4285F4',
  'Weboldal kihívás': '#FF7A1A',
  'Webshop kihívás': '#26313D',
  'Vállalkozói digitális alapok': '#D7B66A',
  'Webináriumok': '#10B981',
  'Okostelefon & számítógép': '#10B981',
  'Okostelefon és számítógép': '#10B981',
  'Céges képzések': '#6B35D8',
};

export default function MonthlyCalendar({ events }) {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDay, setSelectedDay] = useState(null);

  if (!events || events.length === 0) return null;

  const goToPrevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(currentYear - 1); }
    else setCurrentMonth(currentMonth - 1);
  };

  const goToNextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(currentYear + 1); }
    else setCurrentMonth(currentMonth + 1);
  };

  // Hónap eseményei
  const monthEvents = events.filter(e => {
    const d = new Date(e.date + 'T00:00:00');
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  // Naptár generálása
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const offset = firstDay === 0 ? 6 : firstDay - 1; // Hétfőtől kezdve
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const weeks = [];
  let dayCounter = 1 - offset;

  for (let w = 0; w < 6; w++) {
    const week = [];
    for (let d = 0; d < 7; d++) {
      if (dayCounter < 1 || dayCounter > daysInMonth) {
        week.push(null);
      } else {
        const dayDate = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(dayCounter).padStart(2, '0')}`;
        const dayEvents = monthEvents.filter(e => e.date === dayDate);
        week.push({ day: dayCounter, events: dayEvents });
      }
      dayCounter++;
    }
    weeks.push(week);
    if (dayCounter > daysInMonth && w >= 4) break;
  }

  const getEventColor = (event) => {
    const type = event.eventType || event.event_type;
    if (type === 'webinar') return '#10B981';
    if (type === 'project_program') return '#FF7A1A';
    if (type === 'project_session') return '#94A3B8';
    return CATEGORY_COLORS[event.category] || '#6B35D8';
  };

  return (
    <section className="py-16 px-4 bg-warm-pearl">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-graphite mb-2 sm:mb-3">Havi naptárnézet</h2>
          <p className="text-sm sm:text-base text-graphite/60 max-w-xl mx-auto">Tekintsd meg havi bontásban a képzéseket és eseményeket.</p>
        </div>

        {/* Month navigation */}
        <div className="flex items-center justify-between mb-4 sm:mb-6 max-w-2xl mx-auto">
          <button onClick={goToPrevMonth}
            className="p-1.5 sm:p-2 rounded-lg border border-soft-border bg-white hover:border-pulse-orange transition-colors shrink-0">
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-graphite" />
          </button>
          <h3 className="text-base sm:text-xl md:text-2xl font-black text-graphite text-center px-2">
            {MONTHS_HU[currentMonth]} {currentYear}
          </h3>
          <button onClick={goToNextMonth}
            className="p-1.5 sm:p-2 rounded-lg border border-soft-border bg-white hover:border-pulse-orange transition-colors shrink-0">
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-graphite" />
          </button>
        </div>

        {/* Calendar grid */}
        <div className="bg-white rounded-2xl border border-soft-border overflow-hidden max-w-4xl mx-auto">
          {/* Day headers */}
          <div className="grid grid-cols-7 border-b border-soft-border">
            {DAYS_HU.map((day, i) => (
              <div key={i} className="text-center py-1.5 sm:py-2 text-[10px] sm:text-xs font-bold text-graphite/50">
                {day}
              </div>
            ))}
          </div>

          {/* Weeks */}
          <div>
            {weeks.map((week, wi) => (
              <div key={wi} className="grid grid-cols-7 border-b border-soft-border last:border-b-0">
                {week.map((cell, di) => (
                  <div key={di} className={`min-h-[48px] sm:min-h-[80px] md:min-h-[100px] p-0.5 sm:p-1.5 border-r border-soft-border last:border-r-0 ${!cell ? 'bg-secondary/30' : ''}`}>
                    {cell && (
                      <>
                        <div className="text-[10px] sm:text-xs font-semibold text-graphite/60 mb-0.5 sm:mb-1">{cell.day}</div>
                        <div className="space-y-0.5 sm:space-y-1">
                          {cell.events.slice(0, 1).map((ev, ei) => {
                            const color = getEventColor(ev);
                            const type = ev.eventType || ev.event_type;
                            return (
                              <button key={ei}
                                onClick={() => setSelectedDay(cell.day)}
                                className="block w-full text-left px-1 py-0.5 sm:px-1.5 rounded text-[9px] sm:text-[10px] font-semibold truncate transition-all hover:opacity-80"
                                style={{ background: color + '20', color }}>
                                <span className="truncate block">{ev.title}</span>
                              </button>
                            );
                          })}
                          {cell.events.length > 1 && (
                            <div className="text-[9px] sm:text-[10px] font-semibold text-graphite/50 px-1">
                              +{cell.events.length - 1}
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Selected day events */}
        <AnimatePresence>
          {selectedDay && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              className="mt-4 max-w-2xl mx-auto">
              <div className="bg-white rounded-xl border border-soft-border p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-graphite">{selectedDay}. {MONTHS_HU[currentMonth]} eseményei</h4>
                  <button onClick={() => setSelectedDay(null)} className="text-xs text-graphite/50 hover:text-graphite">Bezárás</button>
                </div>
                <div className="space-y-2">
                  {monthEvents.filter(e => parseInt(e.date.split('-')[2]) === selectedDay).map((ev, i) => {
                    const color = getEventColor(ev);
                    const type = ev.eventType || ev.event_type;
                    return (
                      <Link key={i} to={ev.detailsUrl || '#'} className="flex items-start gap-3 p-2 rounded-lg hover:opacity-80 transition-opacity" style={{ background: color + '10' }}>
                        <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: color }} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-graphite truncate">{ev.title}</p>
                          <p className="text-xs text-graphite/60">{ev.start_time} {type === 'webinar' ? '• Díjmentes webinár' : type === 'project_session' ? '• A program része' : ''}</p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 sm:gap-4 mt-4 sm:mt-6 text-[11px] sm:text-xs">
          <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full" style={{ background: '#10B981' }} /><span className="text-graphite/60">Webinár</span></div>
          <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full" style={{ background: '#FF7A1A' }} /><span className="text-graphite/60">Projektprogram</span></div>
          <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full" style={{ background: '#94A3B8' }} /><span className="text-graphite/60">Projektalkalom</span></div>
          <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full" style={{ background: '#6B35D8' }} /><span className="text-graphite/60">AI képzés</span></div>
          <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full" style={{ background: '#4285F4' }} /><span className="text-graphite/60">Google tanfolyam</span></div>
        </div>
      </div>
    </section>
  );
}