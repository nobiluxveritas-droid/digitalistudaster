import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight, CheckCircle } from 'lucide-react';
import { formatEventDate, formatEventTime, formatPrice, getActivePrice } from '../../data';
import { getEventCategoryColor } from '../../lib/categoryColors';
import { buyWithDate } from '../../lib/buyWithDate';

export default function NextCourseHighlight({ events }) {
  if (!events || events.length === 0) return null;

  const todayStr = new Date().toISOString().split('T')[0];
  const nextEvent = events.find(e => e.date >= todayStr);
  if (!nextEvent) return null;

  const color = getEventCategoryColor(nextEvent);
  const type = nextEvent.eventType || nextEvent.event_type;
  const isWebinar = type === 'webinar';
  const course = nextEvent.courseInfo;
  const priceInfo = course ? getActivePrice(course, nextEvent) : null;
  const priceLabel = isWebinar
    ? 'Díjmentes'
    : priceInfo?.current
      ? formatPrice(priceInfo.current)
      : 'Egyedi ajánlat';
  const valueProp = course?.promise || nextEvent.description || '';

  const detailsUrl = nextEvent.detailsUrl || '#';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      className="rounded-2xl p-5 md:p-6 h-full flex flex-col"
      style={{
        background: 'rgba(255,255,255,0.06)',
        border: '1px solid rgba(255,255,255,0.12)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Badge */}
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold mb-3 self-start"
        style={{ background: color.bg, color: color.light }}>
        <span className="w-1.5 h-1.5 rounded-full" style={{ background: color.primary }} />
        {isWebinar ? 'Következő webinár' : 'Következő tanfolyam'}
      </div>

      {/* Title */}
      <h3 className="text-lg md:text-xl font-black text-white leading-tight mb-2">
        {course?.title || nextEvent.title}
      </h3>

      {/* Value prop */}
      {valueProp && (
        <p className="text-sm text-white/55 leading-relaxed mb-4 line-clamp-2">{valueProp}</p>
      )}

      {/* Meta grid */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="rounded-lg p-2.5" style={{ background: 'rgba(255,255,255,0.04)' }}>
          <div className="flex items-center gap-1 text-[10px] text-white/65 mb-0.5">
            <Calendar className="w-3 h-3" /> Dátum
          </div>
          <p className="text-sm font-bold text-white">{formatEventDate(nextEvent.date)}</p>
        </div>
        <div className="rounded-lg p-2.5" style={{ background: 'rgba(255,255,255,0.04)' }}>
          <div className="flex items-center gap-1 text-[10px] text-white/65 mb-0.5">
            <Clock className="w-3 h-3" /> Időpont
          </div>
          <p className="text-sm font-bold text-white">{formatEventTime(nextEvent.start_time) || '—'}</p>
        </div>
        <div className="rounded-lg p-2.5" style={{ background: 'rgba(255,255,255,0.04)' }}>
          <div className="text-[10px] text-white/65 mb-0.5">Kategória</div>
          <p className="text-sm font-bold truncate" style={{ color: color.light }}>{nextEvent.category}</p>
        </div>
        <div className="rounded-lg p-2.5" style={{ background: 'rgba(255,255,255,0.04)' }}>
          <div className="text-[10px] text-white/65 mb-0.5">Ár</div>
          <p className="text-sm font-black" style={{ color: '#FF7A1A' }}>{priceLabel}</p>
        </div>
      </div>

      {/* CTAs */}
      <div className="mt-auto flex flex-col gap-2">
        <Link to={detailsUrl}
          className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-white transition-all hover:scale-[1.02]"
          style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 4px 16px rgba(255,122,26,0.3)' }}>
          Megnézem a részleteket <ArrowRight className="w-4 h-4" />
        </Link>
        {!isWebinar && course && (
          <button onClick={() => buyWithDate(course, nextEvent)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all border hover:bg-white/8"
            style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'white' }}>
            <CheckCircle className="w-4 h-4 text-green-400" /> Jelentkezem erre a dátumra
          </button>
        )}
        {isWebinar && (
          <Link to={detailsUrl}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all border hover:bg-white/8"
            style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'white' }}>
            Ingyenes webinárra jelentkezem
          </Link>
        )}
      </div>
    </motion.div>
  );
}