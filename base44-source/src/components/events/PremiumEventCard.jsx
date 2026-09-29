import React from 'react';
import { Clock, ArrowRight, Briefcase, PlayCircle, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import BuyButton from '../shared/BuyButton';
import { addToCart, useCart } from '../../lib/cart';

const LEVEL_STYLES = {
  'kezdő': { bg: '#F0FDF4', color: '#166534', label: 'Kezdő' },
  'haladó': { bg: '#EFF6FF', color: '#1E40AF', label: 'Haladó' },
  'pro': { bg: '#F5F3FF', color: '#6B21A8', label: 'Pro' },
  'projektprogram': { bg: '#FFF7ED', color: '#C2410C', label: 'Projektprogram' },
  'céges': { bg: '#F5F3FF', color: '#6B21A8', label: 'Céges' },
};

export default function PremiumEventCard({ event }) {
  const cartItems = useCart();
  if (!event) return null;
  const inCart = cartItems.some((item) => item.id === event.course_id);

  const { categoryStyle, formattedDate, formattedTime, priceLabel, detailsUrl, level, duration, durationCategory, businessRecommended, courseInfo, priceInfo } = event;
  const levelStyle = LEVEL_STYLES[level] || LEVEL_STYLES['kezdő'];
  const eventType = event.eventType || event.event_type;
  const colors = courseInfo?.colorTheme || { primary: categoryStyle.color, secondary: categoryStyle.color };

  const isWebinar = eventType === 'webinar';
  const isProjectProgram = eventType === 'project_program';
  const isProjectSession = eventType === 'project_session';
  const isPaid = !isWebinar && !isProjectSession;

  // CTA szövegek
  let primaryCtaText = 'Jelentkezem';
  if (isWebinar) primaryCtaText = 'Regisztrálok';
  if (isProjectProgram) primaryCtaText = 'Jelentkezem a teljes programra';

  let secondaryCtaText = 'Elolvasom';
  if (isWebinar) secondaryCtaText = 'Érdekel, de más időpontban';
  if (isProjectProgram) secondaryCtaText = 'Program részletei';
  if (isProjectSession) secondaryCtaText = 'Teljes program megtekintése';

  const currentPrice = priceInfo?.current ?? null;

  const handleAddToCart = () => {
    if (courseInfo?.id) {
      addToCart({ id: courseInfo.id, title: courseInfo.title, price: currentPrice });
    }
  };

  // Projektalkalom: nagyon kompakt
  if (isProjectSession) {
    return (
      <div className="group bg-white rounded-xl border border-soft-border overflow-hidden shadow-sm hover:shadow-md transition-all">
        <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${categoryStyle.color}80, ${categoryStyle.color}40)` }} />
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: categoryStyle.bg, color: categoryStyle.color }}>
              A program része
            </span>
            <span className="text-xs font-semibold text-graphite/60 shrink-0">{formattedDate} {formattedTime}</span>
          </div>
          <h3 className="text-sm font-bold text-graphite mb-2 line-clamp-1">{event.title}</h3>
          <Link to={detailsUrl && detailsUrl !== '#' ? detailsUrl : '/esemenyek'}
            className="inline-flex items-center gap-1 text-xs font-semibold transition-colors hover:underline"
            style={{ color: categoryStyle.color }}>
            {secondaryCtaText} <ExternalLink className="w-3 h-3" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="group bg-white rounded-2xl border border-soft-border overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
      style={isProjectProgram ? { boxShadow: `0 4px 24px ${colors.primary}22` } : {}}>

      {/* Accent bar */}
      <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${categoryStyle.color}, ${categoryStyle.color}80)` }} />

      <div className="p-5">
        {/* Header: date + category + price */}
        <div className="flex items-start justify-between gap-3 mb-4">
          {/* Date block */}
          <div className="flex flex-col items-center justify-center px-3 py-2 rounded-lg shrink-0 min-w-[64px]"
            style={{ background: categoryStyle.bg }}>
            {formattedDate && (
              <>
                <span className="text-xs font-bold text-graphite/70">
                  {formattedDate.split(' ')[0]}
                </span>
                <span className="text-xl font-black" style={{ color: categoryStyle.color }}>
                  {formattedDate.split(' ')[1] || ''}
                </span>
              </>
            )}
            {formattedTime && (
              <span className="text-xs font-semibold text-graphite/50 mt-0.5">
                {formattedTime}
              </span>
            )}
          </div>

          {/* Category badge */}
          <div className="flex-1 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full text-white truncate"
              style={{ background: categoryStyle.color }}>
              <span>{categoryStyle.icon}</span>
              <span className="truncate">{event.category}</span>
            </span>
          </div>

          {/* Price */}
          <div className="text-right shrink-0 max-w-[140px]">
            {isPaid && currentPrice != null && priceInfo?.original && priceInfo.original > currentPrice && (
              <div className="text-xs text-graphite/40 line-through leading-none mb-0.5">
                {priceInfo.original.toLocaleString('hu-HU')} Ft
              </div>
            )}
            <div className={`font-black ${isWebinar ? 'text-base' : 'text-lg'} leading-tight`} style={{ color: isWebinar ? '#10B981' : '#171321' }}>
              {priceLabel}
            </div>
            {priceInfo?.label && isPaid && (
              <div className="text-[10px] font-bold mt-0.5" style={{ color: priceInfo.hasEarlyBird ? '#10B981' : colors.primary }}>
                {priceInfo.label}
              </div>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-graphite mb-2 line-clamp-2 group-hover:text-pulse-orange transition-colors">
          {event.title}
        </h3>

        {/* Tags row */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{ background: levelStyle.bg, color: levelStyle.color }}>
            {levelStyle.label}
          </span>
          {event.format && !isWebinar && (
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{ background: event.format === 'online' ? '#EFF6FF' : '#F0FDF4', color: event.format === 'online' ? '#1E40AF' : '#166534' }}>
              {event.format === 'online' ? '🌐 Online' : '👥 Személyes'}
            </span>
          )}
          {isWebinar && (
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{ background: '#F0FDF4', color: '#166534' }}>
              📢 Webinár
            </span>
          )}
          {duration && (
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-secondary text-graphite/70 inline-flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {durationCategory}
            </span>
          )}
          {businessRecommended && (
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full inline-flex items-center gap-1"
              style={{ background: '#FFFBEB', color: '#92400E' }}>
              <Briefcase className="w-3 h-3" />
              Vállalkozóknak
            </span>
          )}
        </div>

        {/* Description */}
        {event.description && (
          <p className="text-sm text-graphite/70 mb-3 line-clamp-2 leading-relaxed">
            {event.description}
          </p>
        )}

        {/* Divider */}
        <div className="my-3 h-px bg-soft-border" />

        {/* CTA Buttons */}
        <div className="flex gap-2">
          {isPaid && courseInfo?.ctaType === 'checkout' ? (
            <BuyButton courseName={courseInfo.title} price={currentPrice}
              className="course-buy-button flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg font-bold text-sm"
              style={{
                background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`,
                color: '#fff',
                boxShadow: `0 8px 24px ${colors.primary}44`,
              }}>
              {primaryCtaText} <ArrowRight className="w-3.5 h-3.5" />
            </BuyButton>
          ) : (
            <a href={event.signup_link || '#'}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg text-white font-bold text-sm transition-all hover:shadow-lg"
              style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`, boxShadow: `0 8px 24px ${colors.primary}44` }}>
              {isWebinar ? <><PlayCircle className="w-3.5 h-3.5" /> {primaryCtaText}</> : <>{primaryCtaText} <ArrowRight className="w-3.5 h-3.5" /></>}
            </a>
          )}

          {isPaid && (
            <button onClick={handleAddToCart}
              className="flex items-center justify-center px-3 py-2.5 rounded-lg text-sm font-bold transition-all shrink-0"
              style={inCart
                ? { background: `${colors.primary}20`, color: colors.primary, border: `1.5px solid ${colors.primary}` }
                : { background: 'transparent', color: colors.primary, border: `1.5px solid ${colors.primary}50` }}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
            </button>
          )}

          {detailsUrl && detailsUrl !== '#' && (
            <Link to={detailsUrl}
              className="flex-1 px-3 py-2.5 rounded-lg font-bold text-sm border-2 transition-all hover:bg-warm-pearl text-center"
              style={{ borderColor: colors.primary, color: colors.primary }}>
              {secondaryCtaText}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}