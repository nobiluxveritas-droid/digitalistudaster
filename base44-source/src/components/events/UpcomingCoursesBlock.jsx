import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PremiumEventCard from './PremiumEventCard';

export default function UpcomingCoursesBlock({ events }) {
  if (!events || events.length === 0) return null;

  const now = new Date();
  const cutoff20260708 = new Date('2026-07-08T00:00:00');

  const upcoming = events
    .filter(e => {
      // Csak jövőbeli
      if (new Date(e.date + 'T00:00:00') < now) return false;
      // Projektalkalmak ne jelenjenek meg itt
      const type = e.eventType || e.event_type;
      if (type === 'project_session') return false;
      // 07.01-07.07 között fizetős tanfolyam ne jelenjen meg
      const eventDate = new Date(e.date + 'T00:00:00');
      if (type !== 'webinar' && eventDate < cutoff20260708) return false;
      return true;
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 6);

  if (upcoming.length === 0) return null;

  return (
    <section className="py-16 px-4 bg-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,122,26,0.08) 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-4"
            style={{ background: '#FF7A1A15' }}>
            <Calendar className="w-4 h-4 text-pulse-orange" />
            <span className="text-sm font-bold text-pulse-orange">Hamarosan indul</span>
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-black text-graphite mb-3">Legközelebbi induló képzések</h2>
          <p className="text-graphite/60 max-w-2xl mx-auto">
            Válaszd ki a számodra megfelelő tanfolyamot, nézd meg a részleteket, vagy jelentkezz közvetlenül.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcoming.map((event, idx) => (
            <motion.div
              key={event.id || event.slug || idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(idx * 0.05, 0.3) }}>
              <PremiumEventCard event={event} />
            </motion.div>
          ))}
        </div>

        {/* View all link */}
        <div className="text-center mt-10">
          <Link to="/tanfolyamok"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 font-bold text-sm transition-all hover:bg-warm-pearl"
            style={{ borderColor: '#FF7A1A', color: '#FF7A1A' }}>
            Összes tanfolyam megtekintése <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}