import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Clock, Briefcase, ArrowRight, Calendar, ShoppingCart, MapPin, Video, CheckCircle } from 'lucide-react';
import BuyButton from '../shared/BuyButton';
import { getActivePrice, formatPrice, getEventsByCourseSlug, formatEventDate, formatEventTime, getTimeUntilEarlyBird } from '@/data';
import { addToCart, useCart } from '../../lib/cart';
import { buyWithDate } from '../../lib/buyWithDate';
import { getEventCategoryColor } from '../../lib/categoryColors';
import {
  getCourseLevel, getDurationCategory, getFormatLabel,
  isVisszanezheto, isSzemelyes, getPersonalPrice, scrollToInterestForm,
} from '../../lib/courseHelpers';
import { useCourseOccurrences } from '../../lib/useCourseOccurrences';

const LEVEL_STYLES = {
  'kezdő': { bg: '#F0FDF4', color: '#166534', label: 'Kezdő' },
  'haladó': { bg: '#EFF6FF', color: '#1E40AF', label: 'Haladó' },
  'pro': { bg: '#F5F3FF', color: '#6B21A8', label: 'Pro' },
};

export default function CourseCatalogCard({ course }) {
  const cartItems = useCart();
  const inCart = cartItems.some((item) => item.id === course.id);
  const colors = course.colorTheme || { primary: '#F97316', secondary: '#6B35D8' };

  const level = getCourseLevel(course);
  const levelStyle = LEVEL_STYLES[level] || LEVEL_STYLES['kezdő'];
  const durationCat = getDurationCategory(course);
  const formatLabel = getFormatLabel(course);

  // Következő időpontok
  const upcomingEvents = getEventsByCourseSlug(course.slug).slice(0, 3);
  const firstEvent = upcomingEvents.find(e => (e.eventType === 'single_course' || e.event_type === 'single_course')) || upcomingEvents[0] || null;
  const priceInfo = getActivePrice(course, firstEvent);
  const currentPrice = priceInfo?.current ?? null;
  const originalPrice = priceInfo?.original ?? null;
  const personalPrice = getPersonalPrice(course);
  const earlyBirdCountdown = firstEvent ? getTimeUntilEarlyBird(course, firstEvent) : null;
  const hasUpcoming = upcomingEvents.length > 0;
  const visszanezheto = isVisszanezheto(course);
  const szemelyes = isSzemelyes(course);
  const occurrences = useCourseOccurrences(course.slug);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.05 }}
      whileHover={{ y: -4 }}
      className="group relative rounded-2xl overflow-hidden border border-soft-border bg-white flex flex-col transition-all duration-300 hover:shadow-xl"
      style={{ boxShadow: course.featured ? `0 4px 20px ${colors.primary}11` : undefined }}>

      {/* Top accent bar */}
      <div className="h-1.5 w-full shrink-0" style={{ background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})` }} />

      {course.heroImage && (
        <div className="relative overflow-hidden h-36">
          <img src={course.heroImage} alt={course.title}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 40%, ${colors.primary}20 100%)` }} />
          {course.badge && (
            <div className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold text-white"
              style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})` }}>
              {course.badge}
            </div>
          )}
        </div>
      )}

      <div className="p-5 flex flex-col flex-1">
        {/* Category badge */}
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
            style={{ background: `${colors.primary}15`, color: colors.primary }}>
            {course.category}
          </span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ background: levelStyle.bg, color: levelStyle.color }}>
            {levelStyle.label}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-bold text-base leading-snug mb-1.5 text-graphite group-hover:text-pulse-orange transition-colors">
          {course.title}
        </h3>

        {/* Promise */}
        <p className="text-sm leading-relaxed mb-3 text-graphite/60"
          style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {course.promise}
        </p>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-2 text-xs mb-3 text-graphite/50">
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3" /> {course.duration}
          </span>
          <span>{formatLabel}</span>
          {course.recommendedForBusiness && (
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full"
              style={{ background: '#FFFBEB', color: '#92400E' }}>
              <Briefcase className="w-3 h-3" /> Vállalkozóknak
            </span>
          )}
        </div>

        {/* Price */}
        <div className="mt-auto pt-3 border-t border-soft-border">
          {currentPrice != null && priceInfo?.hasEarlyBird && (
            <div className="mb-1">
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-xl font-black text-graphite">{formatPrice(currentPrice)}</span>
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
            <div className="flex items-baseline gap-2 mb-1 flex-wrap">
              {originalPrice && (
                <span className="text-xs line-through text-graphite/40">{formatPrice(originalPrice)}</span>
              )}
              <span className="text-xl font-black text-graphite">{formatPrice(currentPrice)}</span>
              {priceInfo?.label && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white" style={{ background: colors.primary }}>
                  {priceInfo.label}
                </span>
              )}
            </div>
          )}
          {currentPrice == null && (
            <p className="text-sm font-bold mb-1" style={{ color: colors.primary }}>Egyedi ajánlat</p>
          )}
          {personalPrice != null && (
            <p className="text-xs text-graphite/50">Személyes: {formatPrice(personalPrice)}/fő</p>
          )}
        </div>

        {/* Elérhető időpontok - dátumválasztó blokk */}
        <div className="mt-3 pt-3 border-t border-soft-border">
          <p className="text-xs font-bold text-graphite/70 mb-2 flex items-center gap-1">
            <Calendar className="w-3 h-3" /> Elérhető időpontok
          </p>
          {hasUpcoming ? (
            <div className="space-y-2">
              {upcomingEvents.slice(0, 4).map((evt, i) => {
                const evtColor = getEventCategoryColor(evt);
                const evtType = evt.eventType || evt.event_type;
                const isWebinar = evtType === 'webinar';
                const evtPriceInfo = getActivePrice(course, evt);
                const evtPrice = evtPriceInfo?.current;
                const evtFormat = evt.format || course.format || '';
                const occ = occurrences.find(o => o.date === evt.date);
                const evtStatus = occ?.status || evt.status;
                const evtCapacity = occ?.capacity || evt.capacity;
                const evtSeatsTaken = occ?.seats_taken ?? evt.seats_taken ?? 0;
                const isFull = evtStatus === 'full' || (evtCapacity && evtSeatsTaken >= evtCapacity);
                const isClosed = evtStatus === 'closed' || evtStatus === 'cancelled';
                const isAlmostFull = evtStatus === 'almost_full' || (evtCapacity && evtSeatsTaken / evtCapacity >= 0.8 && !isFull);
                const availableSeats = evtCapacity ? evtCapacity - evtSeatsTaken : null;
                let formatBadge = '';
                if (isWebinar) formatBadge = 'Webinár';
                else if (evtFormat.toLowerCase().includes('visszanézhető')) formatBadge = 'Online, visszanézhető';
                else if (evtFormat.toLowerCase().includes('személyes')) formatBadge = 'Személyes workshop';
                else if (evtFormat.toLowerCase().includes('online')) formatBadge = 'Élő online alkalom';

                return (
                  <div key={i} className="rounded-lg border p-2.5 transition-all hover:shadow-md"
                    style={{ borderColor: `${evtColor.primary}30`, background: `${evtColor.primary}06` }}>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                          <span className="text-xs font-bold" style={{ color: evtColor.primary }}>
                            {formatEventDate(evt.date)}
                          </span>
                          {evt.start_time && (
                            <span className="text-[10px] text-graphite/50 flex items-center gap-0.5">
                              <Clock className="w-2.5 h-2.5" /> {formatEventTime(evt.start_time)}
                            </span>
                          )}
                        </div>
                        {formatBadge && (
                          <span className="inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.5 rounded-full font-semibold"
                            style={{ background: `${evtColor.primary}12`, color: evtColor.primary }}>
                            {(formatBadge === 'Online, visszanézhető' || formatBadge === 'Élő online alkalom') && <Video className="w-2.5 h-2.5" />}
                            {formatBadge === 'Személyes workshop' && <MapPin className="w-2.5 h-2.5" />}
                            {formatBadge}
                          </span>
                        )}
                      </div>
                      <div className="text-right shrink-0">
                        {isWebinar ? (
                          <span className="text-xs font-black text-green-600">Ingyenes</span>
                        ) : evtPrice != null ? (
                          <span className="text-xs font-black text-graphite">{formatPrice(evtPrice)}</span>
                        ) : (
                          <span className="text-xs font-bold text-graphite/50">Egyedi</span>
                        )}
                      </div>
                    </div>
                    {isAlmostFull && !isFull && !isClosed && availableSeats > 0 && (
                      <span className="inline-flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded-full mb-1" style={{ background: '#FEF3C7', color: '#92400E' }}>
                        Már csak {availableSeats} hely
                      </span>
                    )}
                    {isFull && (
                      <span className="inline-flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded-full mb-1" style={{ background: '#FEE2E2', color: '#DC2626' }}>
                        Betelt
                      </span>
                    )}
                    {isClosed && (
                      <span className="inline-flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded-full mb-1" style={{ background: '#F3F4F6', color: '#6B7280' }}>
                        Lezárult
                      </span>
                    )}
                    <button onClick={() => !isFull && !isClosed && buyWithDate(course, evt)}
                      disabled={isFull || isClosed}
                      className={`w-full py-1.5 rounded-md text-[11px] font-bold text-white transition-all flex items-center justify-center gap-1 ${isFull || isClosed ? 'opacity-50 cursor-not-allowed' : 'hover:brightness-110'}`}
                      style={{ background: isFull || isClosed ? '#9CA3AF' : `linear-gradient(135deg, ${evtColor.primary}, ${evtColor.primary}dd)` }}>
                      {isFull ? 'Betelt' : isClosed ? 'Lezárult' : (<><CheckCircle className="w-3 h-3" /> Ezt az időpontot választom</>)}
                    </button>
                  </div>
                );
              })}
              {upcomingEvents.length > 4 && (
                <Link to={course.detailsPath}
                  className="block text-center text-xs font-semibold text-graphite/50 hover:text-pulse-orange py-1 transition-colors">
                  +{upcomingEvents.length - 4} további időpont megtekintése
                </Link>
              )}
            </div>
          ) : (
            <p className="text-xs text-graphite/40 italic">Új időpont szervezés alatt.</p>
          )}
          {visszanezheto && !hasUpcoming && (
            <p className="text-xs text-graphite/40 mt-1.5 italic">
              Az online képzés felvételre kerül, ezért akkor is jelentkezhetsz, ha az időpontban nem tudsz élőben részt venni.
            </p>
          )}
          {szemelyes && !hasUpcoming && (
            <p className="text-xs text-graphite/40 mt-1.5 italic">
              Személyes csoportos oktatás minimum 5 főtől, külön meghirdetett időpontban vagy céges ajánlat alapján.
            </p>
          )}
        </div>

        {/* CTAs */}
        <div className="mt-3 flex gap-2">
          <BuyButton courseName={course.title} price={currentPrice}
            className="course-buy-button flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg font-bold text-sm"
            style={{
              background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`,
              color: '#ffffff',
              boxShadow: `0 8px 20px ${colors.primary}44`,
            }}>
            Jelentkezem →
          </BuyButton>
          <button onClick={() => {
            addToCart({ id: course.id, title: course.title, price: currentPrice });
          }}
            className="flex items-center justify-center px-3 py-2.5 rounded-lg text-sm font-bold transition-all"
            style={inCart
              ? { background: `${colors.primary}20`, color: colors.primary, border: `1.5px solid ${colors.primary}` }
              : { background: 'transparent', color: colors.primary, border: `1.5px solid ${colors.primary}50` }}>
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
        <div className="mt-2 flex gap-2">
          <Link to={course.detailsPath}
            className="flex-1 px-3 py-2 rounded-lg text-sm font-semibold text-center transition-all border"
            style={{ color: colors.primary, borderColor: `${colors.primary}40`, background: 'transparent' }}>
            Elolvasom
          </Link>
          <button onClick={scrollToInterestForm}
            className="flex-1 px-3 py-2 rounded-lg text-sm font-semibold text-center transition-all border border-soft-border text-graphite/60 hover:border-pulse-orange hover:text-pulse-orange">
            Érdekel, de más időpontban
          </button>
        </div>
      </div>
    </motion.div>
  );
}