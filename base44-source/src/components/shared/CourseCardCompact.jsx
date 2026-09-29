import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShoppingCart, ArrowRight, Clock, Star, CheckCircle, Sparkles } from 'lucide-react';
import BuyButton from './BuyButton';
import { addToCart, useCart } from '../../lib/cart';
import { getActivePrice, formatPrice } from '../../data';

export default function CourseCardCompact({ course, onCartClick }) {
  const cartItems = useCart();
  const inCart = cartItems.some((item) => item.id === course.id);

  const colors = course.colorTheme || { primary: '#F97316', secondary: '#6B35D8' };
  const isQuestionnaire = course.ctaType === 'questionnaire';
  const ctaLink = isQuestionnaire ? course.questionnaireLink : course.detailsPath;

  // Központi árlogika
  const priceInfo = getActivePrice(course, null);
  const currentPrice = priceInfo?.current ?? null;
  const originalPrice = priceInfo?.original ?? null;

  // CTA szöveg logika
  let ctaText = 'Megveszem';
  if (course.ctaText) ctaText = course.ctaText;
  else if (isQuestionnaire) ctaText = 'Kitöltöm';
  else if (course.isService) ctaText = 'Ajánlatot kérek';

  const handleAddToCart = () => {
    addToCart({ id: course.id, title: course.title, price: currentPrice });
    onCartClick && onCartClick();
  };

  // Premium card (service or package) - wider, dark, stands out
  const isPremium = course.isService || course.isPackage;
  const isWide = isPremium;

  // Premium dark gradient based on course type
  const premiumBg = course.isService
    ? 'linear-gradient(160deg, #1E0D35 0%, #2D1060 50%, #1E0D35 100%)'
    : course.categorySlug === 'webshop-kihivas'
    ? 'linear-gradient(160deg, #1A0A2E 0%, #2D0D5C 50%, #1E0D35 100%)'
    : 'linear-gradient(160deg, #2A0A1E 0%, #4A1020 50%, #2A0A1E 100%)';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.05 }}
      whileHover={{ y: -4 }}
      className={`group relative rounded-2xl overflow-hidden border flex flex-col transition-all duration-300 hover:shadow-xl ${
        isWide ? 'sm:col-span-2 lg:col-span-3' : ''} ${
        isPremium ? 'border-transparent' : (course.featured ? 'ring-2' : 'border-soft-border')}`}
      style={isPremium
        ? { background: premiumBg, boxShadow: `0 8px 40px ${colors.primary}33, 0 0 0 1.5px ${colors.primary}55` }
        : course.featured
        ? { borderColor: colors.primary, boxShadow: `0 4px 20px ${colors.primary}11` }
        : {}}>

      {/* Top accent bar */}
      <div className="h-1.5 w-full shrink-0" style={{ background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})` }} />

      <div className={isPremium ? 'grid md:grid-cols-2 gap-0 flex-1' : 'flex flex-col flex-1'}>
        {/* Course image */}
        {course.heroImage &&
        <div className={`relative overflow-hidden ${isPremium ? 'h-56 md:h-full min-h-[200px]' : 'h-40'}`}>
          <img src={course.heroImage} alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
          <div className="absolute inset-0" style={{ background: `linear-gradient(180deg, transparent 40%, ${isPremium ? 'rgba(13,5,23,0.6)' : colors.primary + '20'} 100%)` }} />
          {isPremium && (
            <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-white"
              style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`, boxShadow: `0 4px 12px ${colors.primary}44` }}>
              <Sparkles className="w-3 h-3 fill-white" /> {course.badge || 'Prémium csomag'}
            </div>
          )}
        </div>
        }

        <div className={`p-5 flex flex-col flex-1 ${isPremium ? 'text-white' : ''}`}>
          {/* Category badge */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
            style={{ background: isPremium ? 'rgba(255,255,255,0.12)' : `${colors.primary}15`, color: isPremium ? '#fff' : colors.primary }}>
              {course.category}
            </span>
            {!isPremium && course.badge &&
            <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white flex items-center gap-1"
            style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})` }}>
              <Star className="w-2.5 h-2.5 fill-white" /> {course.badge}
            </span>
            }
          </div>

          {/* Title */}
          <h3 className={`font-bold text-base leading-snug mb-1.5 ${isPremium ? 'text-white' : 'text-graphite'}`}>{course.title}</h3>

          {/* Short promise - max 2 lines */}
          <p className={`text-sm leading-relaxed mb-3 ${isPremium ? 'text-white/70' : 'text-graphite/60'}`}
          style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {course.promise}
          </p>

          {/* Package items for premium packages */}
          {isPremium && course.packageItems && (
            <div className="mb-3">
              <p className="text-xs font-bold text-white/70 mb-1.5 uppercase tracking-wide">A csomag tartalma:</p>
              <div className="flex flex-wrap gap-1.5">
                {course.packageItems.map((item, i) => (
                  <span key={i} className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-lg"
                    style={{ background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.85)' }}>
                    <CheckCircle className="w-3 h-3" style={{ color: colors.primary }} /> {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Meta: duration + format */}
          <div className={`flex flex-wrap items-center gap-2 text-xs mb-3 ${isPremium ? 'text-white/70' : 'text-graphite/50'}`}>
            {course.duration &&
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3 h-3" /> {course.duration}
            </span>
            }
            <span className="inline-flex items-center gap-1">
              {course.format}
            </span>
          </div>

          {course.note && <p className={`text-xs mb-2 ${isPremium ? 'text-white/65' : 'text-graphite/40'}`}>{course.note}</p>}
          {course.extraInfo &&
          <p className="text-xs font-medium mb-2" style={{ color: colors.primary }}>
              ✓ {course.extraInfo}
            </p>
          }

          {/* Price */}
          {course.id !== 'ai-automatizacio-cegeknek' && (
          <div className={`mt-auto pt-3 ${isPremium ? 'border-t border-white/10' : 'border-t border-soft-border'}`}>
            {currentPrice != null &&
            <div className="flex items-baseline gap-2 mb-2 flex-wrap">
              {originalPrice &&
            <span className={`text-xs line-through ${isPremium ? 'text-white/65' : 'text-graphite/40'}`}>{formatPrice(originalPrice)}</span>
            }
              <span className={`text-xl font-black ${isPremium ? 'text-white' : 'text-graphite'}`}>{formatPrice(currentPrice)}</span>
              {priceInfo?.hasEarlyBird && priceInfo?.earlyBirdDiscount > 0 &&
            <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
            style={{ background: colors.primary }}>
                   -{priceInfo.earlyBirdDiscount}%
                 </span>
            }
            {priceInfo?.label && !priceInfo?.hasEarlyBird &&
            <span className="text-xs font-bold px-2 py-0.5 rounded-full text-white"
            style={{ background: colors.primary }}>
                   {priceInfo.label}
                 </span>
            }
            </div>
            }
            {currentPrice == null &&
            <p className="text-sm font-bold mb-2" style={{ color: colors.primary }}>Egyedi ajánlat</p>
            }
          </div>
          )}

          {/* CTAs */}
            <div className="flex gap-2">
              {isQuestionnaire ?
              <Link to={ctaLink}
              className="flex-1 flex items-center justify-center gap-1.5 py-3 px-4 rounded-lg text-white font-bold text-sm transition-all duration-300 hover:brightness-120 hover:scale-[1.02] active:scale-[0.98] shadow-lg"
              style={{ background: `linear-gradient(90deg, ${colors.primary}, ${colors.secondary})`, boxShadow: `0 8px 24px ${colors.primary}55` }}>
                  {ctaText} <ArrowRight className="w-3.5 h-3.5" />
                </Link> :

              <BuyButton courseName={course.title} price={currentPrice}
              className="course-buy-button flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-bold text-sm"
              style={{ 
                background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
                color: '#ffffff',
                opacity: 1,
                border: 'none',
                boxShadow: `0 12px 26px ${colors.primary}55`,
                cursor: 'pointer'
              }}>
                Megveszem →
              </BuyButton>
              }
              {course.id !== 'ai-automatizacio-cegeknek' && (
              <button onClick={handleAddToCart}
              className="flex items-center justify-center gap-1.5 px-3 py-3 rounded-lg text-sm font-bold transition-all"
              style={inCart ?
              { background: `${colors.primary}20`, color: colors.primary, border: `1.5px solid ${colors.primary}` } :
              { background: 'transparent', color: colors.primary, border: `1.5px solid ${colors.primary}50` }}>
                <ShoppingCart className="w-4 h-4" />
              </button>
              )}
              <Link to={course.detailsPath}
              className="flex items-center justify-center gap-1.5 px-3 py-3 rounded-lg text-sm font-semibold transition-all"
              style={{ color: colors.primary, border: `1.5px solid ${colors.primary}40`, background: 'transparent' }}>
                Részletek <ArrowRight className="w-3.5 h-3.5" />
              </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}