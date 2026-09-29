import React from 'react';
import { motion } from 'framer-motion';
import { Target, ArrowRight, Clock, CheckCircle, Calendar, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getActivePrice, formatPrice, getEventsByCourseId, formatEventDate } from '../../data';

export default function ProjectProgramsBlock({ events }) {
  if (!events || events.length === 0) return null;

  const programEvents = events.filter(e => {
    const type = e.eventType || e.event_type;
    return type === 'project_program';
  });

  if (programEvents.length === 0) return null;

  // Csoportosítás course_id alapján, hogy minden program csak egyszer jelenjen meg
  const seenCourses = new Set();
  const uniquePrograms = [];
  for (const ev of programEvents) {
    if (ev.course_id && !seenCourses.has(ev.course_id)) {
      seenCourses.add(ev.course_id);
      uniquePrograms.push(ev);
    } else if (!ev.course_id && !seenCourses.has(ev.slug)) {
      seenCourses.add(ev.slug);
      uniquePrograms.push(ev);
    }
  }

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-warm-pearl to-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0" style={{ background: '#FF7A1A15' }}>
            <Target className="w-6 h-6 text-pulse-orange" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-graphite">Projektprogramok és kihívások</h2>
            <p className="text-graphite/60 mt-1">Többnapos, intenzív képzések valódi eredményekkel</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {uniquePrograms.map((event, idx) => {
            const courseInfo = event.courseInfo;
            const priceInfo = courseInfo ? getActivePrice(courseInfo, event) : null;
            const colors = courseInfo?.colorTheme || { primary: '#FF7A1A', secondary: '#6F3DFF' };
            const currentPrice = priceInfo?.current ?? null;
            const originalPrice = priceInfo?.original ?? null;

            // Napi alkalmak (project_session-ök) lekérdezése
            const sessions = event.course_id
              ? getEventsByCourseId(event.course_id).filter(e =>
                  (e.eventType || e.event_type) === 'project_session'
                )
              : [];

            const detailsUrl = event.detailsUrl && event.detailsUrl !== '#' ? event.detailsUrl : '/esemenyek';

            return (
              <motion.div key={event.id || event.slug || idx}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: Math.min(idx * 0.05, 0.2) }}
                className="rounded-2xl overflow-hidden border border-soft-border bg-white flex flex-col shadow-md hover:shadow-xl transition-shadow">

                {/* Top accent bar */}
                <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})` }} />

                <div className="p-5 flex flex-col flex-1">
                  {/* Badge + duration */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold"
                      style={{ background: colors.primary + '15', color: colors.primary }}>
                      <Target className="w-3 h-3" /> Projektprogram
                    </span>
                    {courseInfo?.duration && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-graphite/50">
                        <Clock className="w-3 h-3" /> {courseInfo.duration}
                      </span>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-black text-graphite mb-1.5 leading-tight">
                    {courseInfo?.title || event.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-graphite/60 mb-4 leading-relaxed line-clamp-2">
                    {courseInfo?.subtitle || event.description}
                  </p>

                  {/* Indulás dátuma */}
                  <div className="flex items-center gap-2 mb-3 text-sm">
                    <Calendar className="w-4 h-4 shrink-0" style={{ color: colors.primary }} />
                    <span className="font-semibold text-graphite">Indulás:</span>
                    <span className="text-graphite/70">{event.formattedDate}</span>
                  </div>

                  {/* Package items */}
                  {courseInfo?.packageItems && courseInfo.packageItems.length > 0 && (
                    <div className="mb-4 space-y-1.5">
                      {courseInfo.packageItems.slice(0, 4).map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs text-graphite/70">
                          <CheckCircle className="w-3.5 h-3.5 shrink-0" style={{ color: colors.primary }} />
                          <span className="line-clamp-1">{item}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* NAPI ALKALMAK */}
                  {sessions.length > 0 && (
                    <div className="mb-4 rounded-xl bg-warm-pearl/60 border border-soft-border p-3">
                      <div className="text-xs font-bold text-graphite/50 uppercase tracking-wide mb-2">
                        Napi alkalmak
                      </div>
                      <div className="space-y-1">
                        {sessions.slice(0, 5).map((s, i) => (
                          <div key={i} className="flex items-center justify-between gap-2 text-xs">
                            <span className="text-graphite/70 font-medium">
                              {formatEventDate(s.date)}
                            </span>
                            <span className="text-graphite/40 text-[10px] font-semibold px-1.5 py-0.5 rounded"
                              style={{ background: colors.primary + '10', color: colors.primary }}>
                              A program része
                            </span>
                          </div>
                        ))}
                        {sessions.length > 5 && (
                          <div className="text-xs text-graphite/40 font-medium pt-0.5">
                            +{sessions.length - 5} további alkalom
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Price block */}
                  <div className="mt-auto pt-4 border-t border-soft-border">
                    <div className="flex items-baseline gap-2 mb-3 flex-wrap">
                      {originalPrice && originalPrice > currentPrice && (
                        <span className="text-sm line-through text-graphite/40">
                          {formatPrice(originalPrice)}
                        </span>
                      )}
                      <span className="text-2xl font-black text-graphite">
                        {formatPrice(currentPrice)}
                      </span>
                      {priceInfo?.label && (
                        <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
                          style={{ background: priceInfo.hasEarlyBird ? '#10B981' : colors.primary }}>
                          {priceInfo.label}
                        </span>
                      )}
                    </div>

                    <div className="flex gap-2 mb-2">
                      <Link to={detailsUrl}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-white font-bold text-sm transition-all hover:scale-[1.02]"
                        style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`, boxShadow: `0 6px 20px ${colors.primary}33` }}>
                        Jelentkezem <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link to={detailsUrl}
                        className="px-4 py-2.5 rounded-xl font-bold text-sm border-2 transition-all hover:bg-warm-pearl"
                        style={{ borderColor: colors.primary + '40', color: colors.primary }}>
                        Részletek
                      </Link>
                    </div>

                    {/* Érdekel, de más időpontban */}
                    <Link to="/esemenyek"
                      className="flex items-center justify-center gap-1 text-xs font-semibold text-graphite/50 hover:text-graphite/80 transition-colors pt-1">
                      Érdekel, de más időpontban <ChevronRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}