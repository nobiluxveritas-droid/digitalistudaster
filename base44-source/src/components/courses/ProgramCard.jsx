import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Sparkles, Calendar, Clock, ChevronRight } from 'lucide-react';
import BuyButton from '../shared/BuyButton';
import { getActivePrice, formatPrice, getEventsByCourseSlug, formatEventDate, getTimeUntilEarlyBird } from '@/data';
import { scrollToInterestForm } from '../../lib/courseHelpers';

export default function ProgramCard({ course }) {
  const colors = course.colorTheme || { primary: '#FF7A1A', secondary: '#6F3DFF' };
  // A program napi alkalmak (project_session)
  const allProgramEvents = getEventsByCourseSlug(course.slug);
  const sessions = allProgramEvents.filter(
    (e) => e.eventType === 'project_session' || e.event_type === 'project_session'
  );
  // A program indulási dátuma
  const programStart = allProgramEvents.find(
    (e) => e.eventType === 'project_program' || e.event_type === 'project_program'
  );
  const priceInfo = getActivePrice(course, programStart);
  const currentPrice = priceInfo?.current ?? null;
  const originalPrice = priceInfo?.original ?? null;
  const earlyBirdCountdown = programStart ? getTimeUntilEarlyBird(course, programStart) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="relative rounded-2xl overflow-hidden flex flex-col bg-white border border-soft-border shadow-md hover:shadow-xl transition-all duration-300">

      {/* Top accent bar */}
      <div className="h-1.5 w-full shrink-0" style={{ background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})` }} />

      {course.heroImage && (
        <div className="relative overflow-hidden h-40">
          <img src={course.heroImage} alt={course.title}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.4) 100%)` }} />
          <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white"
            style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})` }}>
            <Sparkles className="w-3 h-3 fill-white" /> Projektprogram
          </div>
        </div>
      )}

      <div className="p-5 flex flex-col flex-1">
        {/* Title + duration */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-black text-lg text-graphite leading-tight">{course.title}</h3>
        </div>
        {course.duration && (
          <div className="flex items-center gap-1 text-xs font-semibold text-graphite/50 mb-2">
            <Clock className="w-3 h-3" /> {course.duration}
          </div>
        )}
        <p className="text-sm text-graphite/60 mb-4 leading-relaxed line-clamp-2">
          {course.subtitle}
        </p>

        {/* Program indulás */}
        {programStart && (
          <div className="mb-4 flex items-center gap-2 text-sm">
            <Calendar className="w-4 h-4 shrink-0" style={{ color: colors.primary }} />
            <span className="font-semibold text-graphite">Indulás:</span>
            <span className="text-graphite/70">{formatEventDate(programStart.date)}</span>
          </div>
        )}

        {/* Csomag tartalma */}
        {course.packageItems && course.packageItems.length > 0 && (
          <div className="mb-4">
            <p className="text-xs font-bold text-graphite/50 mb-1.5 uppercase tracking-wide">A program részei:</p>
            <div className="space-y-1.5">
              {course.packageItems.slice(0, 4).map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-graphite/70">
                  <CheckCircle className="w-3.5 h-3.5 shrink-0" style={{ color: colors.primary }} />
                  <span className="line-clamp-1">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Napi alkalmak */}
        {sessions.length > 0 && (
          <div className="mb-4 rounded-xl bg-warm-pearl/60 border border-soft-border p-3">
            <p className="text-xs font-bold text-graphite/50 mb-1.5 uppercase tracking-wide">Napi alkalmak:</p>
            <div className="space-y-1">
              {sessions.slice(0, 4).map((s, i) => (
                <div key={i} className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-graphite/70">{formatEventDate(s.date)}</span>
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded"
                    style={{ background: colors.primary + '10', color: colors.primary }}>
                    A program része
                  </span>
                </div>
              ))}
              {sessions.length > 4 && (
                <p className="text-xs text-graphite/40 italic">+{sessions.length - 4} további alkalom</p>
              )}
            </div>
          </div>
        )}

        {/* Ár */}
        <div className="mt-auto pt-4 border-t border-soft-border">
          {currentPrice != null && priceInfo?.hasEarlyBird && (
            <div className="mb-3">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-2xl font-black text-graphite">{formatPrice(currentPrice)}</span>
                {priceInfo?.intro != null && (
                  <span className="text-sm line-through text-graphite/50">{formatPrice(priceInfo.intro)}</span>
                )}
                {priceInfo?.normal != null && (
                  <span className="text-xs line-through text-graphite/35">{formatPrice(priceInfo.normal)}</span>
                )}
                <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ background: '#10B981' }}>
                  EarlyBird -15%
                </span>
              </div>
              {earlyBirdCountdown && (
                <p className="text-xs text-green-600 font-semibold mt-1">⏳ {earlyBirdCountdown} a kedvezmény végéig</p>
              )}
            </div>
          )}
          {currentPrice != null && !priceInfo?.hasEarlyBird && (
            <div className="flex items-baseline gap-2 mb-3 flex-wrap">
              {originalPrice && originalPrice > currentPrice && (
                <span className="text-sm line-through text-graphite/40">{formatPrice(originalPrice)}</span>
              )}
              <span className="text-2xl font-black text-graphite">{formatPrice(currentPrice)}</span>
              {priceInfo?.label && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
                  style={{ background: colors.primary }}>
                  {priceInfo.label}
                </span>
              )}
            </div>
          )}
          {currentPrice == null && (
            <p className="text-lg font-bold mb-3" style={{ color: colors.primary }}>Egyedi ajánlat</p>
          )}

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-2">
            <BuyButton courseName={course.title} price={currentPrice}
              className="course-buy-button flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-bold text-sm"
              style={{
                background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`,
                color: '#ffffff',
                boxShadow: `0 6px 20px ${colors.primary}33`,
              }}>
              Jelentkezem <ArrowRight className="w-4 h-4" />
            </BuyButton>
            <Link to={course.detailsPath}
              className="flex-1 px-4 py-2.5 rounded-xl font-bold text-sm text-center transition-all border-2 hover:bg-warm-pearl"
              style={{ borderColor: colors.primary + '40', color: colors.primary }}>
              Részletek
            </Link>
          </div>
          <button onClick={scrollToInterestForm}
            className="w-full mt-2 flex items-center justify-center gap-1 px-4 py-2 rounded-lg text-xs font-semibold text-graphite/50 hover:text-graphite/80 transition-colors">
            Érdekel, de más időpontban <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}