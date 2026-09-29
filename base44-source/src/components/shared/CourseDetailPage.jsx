import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  CheckCircle, Users, Target, BookOpen, Sparkles, ArrowRight,
  ShieldCheck, Clock, Heart, Star, MessageCircle, TrendingUp,
  Calendar, GraduationCap, Zap, FileText, ChevronRight
} from 'lucide-react';
import BuyButton from './BuyButton';
import CTAButton from './CTAButton';
import FAQSection from './FAQSection';
import SectionWrapper from './SectionWrapper';
import ParallaxHeroBackground from './ParallaxHeroBackground';
import ParallaxImage from './ParallaxImage';
import { getCategoryBySlug } from '../../lib/courseData';
import { getActivePrice, formatPrice } from '../../data';

const TRUST_BADGES = [
  { icon: ShieldCheck, label: 'Kezdőknek is tökéletes' },
  { icon: Heart, label: 'Emberi tempó, türelmesen' },
  { icon: TrendingUp, label: 'Azonnali, gyakorlati tudás' },
];

const REASSURANCE_DEFAULTS = [
  'Nem kell előzetes digitális tudás',
  'Érthetően, emberi tempóban haladunk',
  'Lépésről lépésre, türelmesen végigmegyünk minden témán',
  'Kérdezni mindig lehet - nincs "hülye" kérdés',
];

export default function CourseDetailPage({ course }) {
  const {
    title, subtitle, promise, audience = [], outcomes = [], modules = [],
    duration, format, badge, featured,
    ctaType, questionnaireLink, detailsPath, colorTheme, note, extraInfo,
    isService, isPackage, packageItems = [], serviceItems = [],
    category, categorySlug,
  } = course;

  // Központi árlogika
  const priceInfo = getActivePrice(course, null);
  const price = priceInfo?.current ?? null;
  const originalPrice = priceInfo?.original ?? null;
  const priceLabel = priceInfo?.label || '';
  const saving = (originalPrice && price && originalPrice > price) ? (originalPrice - price) : 0;

  const colors = colorTheme || { primary: '#F97316', secondary: '#6B35D8' };
  const categoryData = categorySlug ? getCategoryBySlug(categorySlug) : null;
  const heroImage = course.heroImage || (categoryData && categoryData.heroImage) || 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80';

  useEffect(() => {
    document.title = `${title} - Digitális TudásTér`;
    window.scrollTo(0, 0);
  }, [title]);

  const faqItems = [
    { question: 'Kell előzetes tudás?', answer: 'Nem. A tanfolyam teljesen kezdőknek is érthető, semmilyen előzetes digitális tudás nem szükséges.' },
    { question: 'Online vagy személyes?', answer: format === 'Online vagy személyes' ? 'Mindkettő lehetséges - válaszd azt, ami kényelmesebb.' : format || 'A tanfolyam formátumát egyeztetjük.' },
    { question: 'Kérdezni lehet a tanfolyamon?', answer: 'Igen, bármikor. Nincs "felesleges" kérdés - minden kétségedet eloszlatjuk.' },
    { question: 'Mikor indul a következő csoport?', answer: 'Az aktuális időpontokat az Események oldalon találod. Ha nem találsz megfelelőt, egyeztessünk.' },
  ];

  return (
    <div>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-12 pb-16 md:pt-16 md:pb-20 px-4">
        {/* Background image with dark overlay */}
        <ParallaxHeroBackground
          src={heroImage}
          speed={0.05}
          overlayStyle={{ background: 'linear-gradient(180deg, rgba(13,5,23,0.93) 0%, rgba(13,5,23,0.82) 50%, rgba(13,5,23,0.96) 100%)' }}
        />
        <div className="absolute inset-0" style={{ background: `linear-gradient(160deg, ${colors.primary}22 0%, transparent 50%, ${colors.secondary}22 100%)` }} />

        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left: text */}
            <div>
              {/* Breadcrumb */}
              <div className="flex items-center gap-2 text-xs text-white/70 mb-5">
                <Link to="/tanfolyamok" className="hover:text-white transition-colors">Tanfolyamok</Link>
                <ChevronRight className="w-3 h-3" />
                <Link to={`/${categorySlug}`} className="hover:text-white transition-colors">{category}</Link>
              </div>

              {/* Badge */}
              {badge &&
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-white mb-4"
                  style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`, boxShadow: `0 4px 16px ${colors.primary}44` }}>
                  <Star className="w-3 h-3 fill-white" /> {badge}
                </motion.div>
              }

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
                {title}
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="text-lg md:text-xl text-white/90 font-semibold mb-3 leading-relaxed">
                {promise}
              </motion.p>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                className="text-base text-white/65 leading-relaxed mb-6">
                {subtitle}
              </motion.p>

              {/* Meta badges */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                className="flex flex-wrap gap-2 mb-7">
                {duration &&
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold"
                    style={{ background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.85)' }}>
                    <Clock className="w-3.5 h-3.5 text-pulse-orange" /> {duration}
                  </div>
                }
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold"
                  style={{ background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.85)' }}>
                  <GraduationCap className="w-3.5 h-3.5 text-pulse-orange" /> {format}
                </div>
                {category &&
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold"
                    style={{ background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.85)' }}>
                    <BookOpen className="w-3.5 h-3.5 text-pulse-orange" /> {category}
                  </div>
                }
              </motion.div>

              {/* Price + CTA */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
                className="space-y-4">
                {/* Price */}
                {price &&
                  <div className="flex items-baseline gap-3">
                    {originalPrice &&
                      <span className="text-lg text-white/65 line-through">{formatPrice(originalPrice)}</span>
                    }
                    <span className="text-4xl font-black text-white">{formatPrice(price)}</span>
                    {saving &&
                      <span className="text-xs font-bold rounded-full px-3 py-1 text-white"
                        style={{ background: colors.primary }}>
                        Spórolsz: {saving.toLocaleString('hu-HU')} Ft
                      </span>
                    }
                  </div>
                }

                {/* CTA buttons */}
                <div className="flex flex-wrap gap-3">
                  {ctaType === 'checkout' && price &&
                    <BuyButton courseName={title} price={price}
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-black text-base transition-all hover:scale-105"
                      style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`, boxShadow: `0 8px 32px ${colors.primary}55` }}>
                      Megveszem - {formatPrice(price)}
                    </BuyButton>
                  }
                  {ctaType === 'questionnaire' && questionnaireLink &&
                    <Link to={questionnaireLink}
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-black text-base transition-all hover:scale-105"
                      style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`, boxShadow: `0 8px 32px ${colors.primary}55` }}>
                      Kitöltöm a kérdőívet <ArrowRight className="w-5 h-5" />
                    </Link>
                  }
                  <Link to="/esemenyek"
                    className="inline-flex items-center gap-2 px-6 py-4 rounded-xl font-semibold text-white/80 hover:text-white transition-all border"
                    style={{ borderColor: 'rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.07)' }}>
                    <Calendar className="w-4 h-4" /> Aktuális időpontok
                  </Link>
                </div>

                {extraInfo &&
                  <p className="text-xs text-white/70 mt-2">✓ {extraInfo}</p>
                }
                {note &&
                  <p className="text-xs text-white/70 mt-2">{note}</p>
                }
              </motion.div>
            </div>

            {/* Right: card */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
              className="hidden lg:block">
              <div className="rounded-3xl p-6 border"
                style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)' }}>
                {/* Trust badges */}
                <div className="grid grid-cols-1 gap-3 mb-6">
                  {TRUST_BADGES.map(({ icon: BadgeIcon, label }) =>
                    <div key={label} className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: `${colors.primary}22` }}>
                        <BadgeIcon className="w-4 h-4" style={{ color: colors.primary }} />
                      </div>
                      <span className="text-sm text-white/80 font-medium">{label}</span>
                    </div>
                  )}
                </div>

                {isService && serviceItems.length > 0 &&
                  <div className="space-y-2 mb-6 pt-4 border-t border-white/10">
                    <p className="text-xs font-bold text-white/60 mb-2">Szolgáltatási csomagok:</p>
                    {serviceItems.map((s, i) =>
                      <div key={i} className="flex items-center justify-between rounded-xl px-4 py-2.5"
                        style={{ background: 'rgba(255,255,255,0.07)' }}>
                        <span className="text-white text-sm font-medium">{s.label}</span>
                        <span className="font-bold text-sm" style={{ color: colors.primary }}>
                          {s.price ? formatPrice(s.price) : 'Egyedi ajánlat'}
                        </span>
                      </div>
                    )}
                  </div>
                }

                {isPackage && packageItems.length > 0 &&
                  <div className="space-y-2 mb-6 pt-4 border-t border-white/10">
                    <p className="text-xs font-bold text-white/60 mb-2">A csomag tartalma:</p>
                    {packageItems.map((item, i) =>
                      <div key={i} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 shrink-0" style={{ color: colors.primary }} />
                        <span className="text-sm text-white/75">{item}</span>
                      </div>
                    )}
                  </div>
                }

                {/* Quick info */}
                <div className="pt-4 border-t border-white/10 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-white/60">
                    <Clock className="w-4 h-4" style={{ color: colors.primary }} />
                    <span>{duration || 'Egyeztetett időpontban'}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-white/60">
                    <GraduationCap className="w-4 h-4" style={{ color: colors.primary }} />
                    <span>{format}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── REASSURANCE BAR ──────────────────────────────────── */}
      <div className="bg-deep-purple/5 border-y border-soft-border py-5 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {REASSURANCE_DEFAULTS.map((item, i) =>
            <div key={i} className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-pulse-orange mt-0.5 shrink-0" />
              <p className="text-xs font-medium text-graphite/80 leading-relaxed">{item}</p>
            </div>
          )}
        </div>
      </div>

      {/* ── NEKED SZÓL, HA... ────────────────────────────────── */}
      {audience.length > 0 &&
        <SectionWrapper>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
                style={{ background: `${colors.primary}15` }}>
                <Users className="w-4 h-4" style={{ color: colors.primary }} />
                <span className="text-sm font-bold" style={{ color: colors.primary }}>Neked szól, ha...</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-graphite mb-2">Neked szól ez a tanfolyam?</h2>
              <p className="text-graphite/50">Ha valamelyik pontot felismered magadban, ez a tanfolyam biztosan segíteni fog.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {audience.map((item, i) =>
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 bg-white rounded-2xl border border-soft-border p-4 hover:shadow-md transition-all">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: `${colors.primary}15` }}>
                    <CheckCircle className="w-4 h-4" style={{ color: colors.primary }} />
                  </div>
                  <span className="text-graphite font-medium leading-relaxed">{item}</span>
                </motion.div>
              )}
            </div>
          </div>
        </SectionWrapper>
      }

      {/* ── EZT FOGOD TUDNI A VÉGÉRE ─────────────────────────── */}
      {outcomes.length > 0 &&
        <SectionWrapper alt>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
                style={{ background: `${colors.primary}15` }}>
                <Target className="w-4 h-4" style={{ color: colors.primary }} />
                <span className="text-sm font-bold" style={{ color: colors.primary }}>Eredmények</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-graphite mb-2">Ezt fogod tudni a végére</h2>
              <p className="text-graphite/50">Konkrét eredmények, nem általános ígéretek.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {outcomes.map((item, i) =>
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                  className="flex items-start gap-3 bg-white rounded-2xl border border-soft-border p-4 hover:shadow-md transition-all">
                  <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{ background: `linear-gradient(135deg, ${colors.primary}22, ${colors.secondary}11)` }}>
                    <span className="text-xs font-black" style={{ color: colors.primary }}>{i + 1}</span>
                  </div>
                  <span className="text-graphite leading-relaxed">{item}</span>
                </motion.div>
              )}
            </div>
          </div>
        </SectionWrapper>
      }

      {/* ── TEMATIKA / MODULOK ───────────────────────────────── */}
      {modules.length > 0 &&
        <SectionWrapper>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
                style={{ background: `${colors.primary}15` }}>
                <BookOpen className="w-4 h-4" style={{ color: colors.primary }} />
                <span className="text-sm font-bold" style={{ color: colors.primary }}>Tematika</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-graphite mb-2">
                {isService ? 'Hogyan működik?' : 'Tematika, modulok'}
              </h2>
              <p className="text-graphite/50">A tanfolyam ezen fejezeteken vezet végig.</p>
            </div>
            <div className="space-y-3">
              {modules.map((mod, i) =>
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 bg-white rounded-2xl border border-soft-border p-4 hover:shadow-md transition-all">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `linear-gradient(135deg, ${colors.primary}22, ${colors.secondary}11)` }}>
                    <span className="font-black" style={{ color: colors.primary }}>{i + 1}</span>
                  </div>
                  <span className="font-medium text-graphite">{mod}</span>
                </motion.div>
              )}
            </div>
          </div>
        </SectionWrapper>
      }

      {/* ── GYAKORLATI EREDMÉNY ──────────────────────────────── */}
      <SectionWrapper alt>
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <Sparkles className="w-10 h-10 mb-4" style={{ color: colors.primary }} />
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
                style={{ background: `${colors.primary}15` }}>
                <Zap className="w-4 h-4" style={{ color: colors.primary }} />
                <span className="text-sm font-bold" style={{ color: colors.primary }}>Gyakorlati eredmény</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-graphite mb-4">Mit viszel haza?</h2>
              <p className="text-lg text-graphite/60 leading-relaxed mb-6">
                {isService
                  ? 'A szolgáltatás végére működő AI automatizációs rendszered lesz, amit a csapatod önállóan tud használni.'
                  : isPackage
                    ? 'A program végére felépített, működő rendszert viszel magaddal - nem elméletet, hanem konkrét eredményt.'
                    : 'A tanfolyam végére magabiztosan fogod használni az eszközöket. Nem elméletet tanulsz, hanem gyakorlati tudást, amit másnap már használsz is.'
                }
              </p>
            </div>
            <ParallaxImage
              src={heroImage}
              alt={title}
              speed={0.08}
              className="rounded-3xl shadow-xl"
              style={{ height: '16rem' }}
            />
          </div>
        </div>
      </SectionWrapper>

      {/* ── KINEK AJÁNLOTT? ──────────────────────────────────── */}
      <SectionWrapper>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
              style={{ background: `${colors.primary}15` }}>
              <Users className="w-4 h-4" style={{ color: colors.primary }} />
              <span className="text-sm font-bold" style={{ color: colors.primary }}>Kinek ajánlott?</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-graphite mb-2">Kinek ajánlott ez a tanfolyam?</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { icon: ShieldCheck, label: 'Kezdőknek', desc: 'Teljesen nulláról indulunk' },
              { icon: TrendingUp, label: 'Vállalkozóknak', desc: 'Azonnal használható tudás' },
              { icon: Users, label: 'Cégeknek', desc: 'Csapatképzés is lehetséges' },
              { icon: Heart, label: 'Idősebbeknek', desc: 'Türelmes, emberi tempó' },
            ].map((item, i) =>
              <div key={i} className="bg-white rounded-2xl border border-soft-border p-4 text-center">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2"
                  style={{ background: `${colors.primary}15` }}>
                  <item.icon className="w-5 h-5" style={{ color: colors.primary }} />
                </div>
                <p className="font-bold text-graphite text-sm mb-1">{item.label}</p>
                <p className="text-xs text-graphite/50">{item.desc}</p>
              </div>
            )}
          </div>
        </div>
      </SectionWrapper>

      {/* ── ÁR ÉS JELENTKEZÉS ────────────────────────────────── */}
      <SectionWrapper alt>
        <div className="max-w-lg mx-auto">
          <div className="bg-white rounded-3xl border-2 shadow-xl overflow-hidden"
            style={{ borderColor: `${colors.primary}33` }}>
            <div className="px-6 pt-6 pb-4 text-center border-b border-soft-border"
              style={{ background: `linear-gradient(135deg, ${colors.primary}11, ${colors.secondary}08)` }}>
              <p className="text-sm font-semibold text-graphite/50 uppercase tracking-wide mb-1">
                {isService ? 'Szolgáltatás ára' : 'Tanfolyam ára'}
              </p>
              {originalPrice &&
                <p className="text-graphite/40 text-sm line-through mb-1">{formatPrice(originalPrice)}</p>
              }
              <p className="text-5xl font-black mb-1" style={{ color: colors.primary }}>{price ? formatPrice(price) : 'Egyedi ajánlat'}</p>
              {saving &&
                <span className="inline-block text-xs font-bold rounded-full px-3 py-1 text-white mt-2"
                  style={{ background: colors.primary }}>
                  Spórolsz: {saving.toLocaleString('hu-HU')} Ft
                </span>
              }
              <p className="text-sm text-graphite/50 mt-2">
                {isService ? 'egyedi ajánlat' : 'egyszeri díj - nincs rejtett költség'}
              </p>
              {note && <p className="text-xs text-graphite/40 mt-2">{note}</p>}
            </div>
            <div className="px-6 py-5 space-y-3">
              {[
                'Érthetően, lépésről lépésre haladunk',
                'Kérdezni bármikor lehet',
                'Kezdőknek is tökéletes',
                'Azonnali, gyakorlati tudás',
              ].map((feature, i) =>
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 shrink-0" style={{ color: colors.primary }} />
                  <span className="text-sm text-graphite">{feature}</span>
                </div>
              )}
            </div>
            <div className="px-6 pb-6 flex flex-col gap-3">
              {ctaType === 'checkout' && price &&
                <BuyButton courseName={title} price={price}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-white font-black text-base"
                  style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`, boxShadow: `0 6px 24px ${colors.primary}44` }}>
                  {isPackage ? 'Megrendelem' : 'Megveszem'} - {formatPrice(price)}
                </BuyButton>
              }
              {ctaType === 'questionnaire' && questionnaireLink &&
                <Link to={questionnaireLink}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-white font-black text-base"
                  style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`, boxShadow: `0 6px 24px ${colors.primary}44` }}>
                  Kitöltöm a kérdőívet <ArrowRight className="w-5 h-5" />
                </Link>
              }
              <Link to="/esemenyek"
                className="w-full text-center py-3 rounded-xl text-sm font-semibold border-2 transition-all"
                style={{ borderColor: `${colors.primary}33`, color: colors.primary }}>
                Aktuális időpontok megtekintése
              </Link>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── BIZALOMÉPÍTŐ BLOKK ──────────────────────────────── */}
      <section className="py-14 px-4" style={{ background: `linear-gradient(135deg, #0D0517 0%, ${colors.primary}33 40%, #1E0D35 100%)` }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.35)' }}>
            <Heart className="w-4 h-4 text-pulse-orange" />
            <span className="text-sm font-bold text-pulse-orange">Nem kell félni tőle</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
            Nem baj, ha most még nem értesz hozzá. Pont ezért van a tanfolyam.
          </h2>
          <p className="text-white/65 text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            Sokan gondolják, hogy "nem elég ügyesek" vagy "már késő elkezdeni". Ez nem igaz.
            A tanfolyam kifejezetten úgy van felépítve, hogy bárki megértse - technikai előképzettség nélkül is.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { emoji: '🚶', title: 'Lépésről lépésre', desc: 'Semmit nem ugrunk át. Minden lépést elmagyarázunk.' },
              { emoji: '🙋', title: 'Kérdezhetsz bármit', desc: 'Nincs "felesleges" kérdés. Minden kétséged eloszlatjuk.' },
              { emoji: '⏱️', title: 'A saját tempódban', desc: 'Nem kell versenyezni. Mindenki a saját ütemében halad.' },
            ].map((item, i) =>
              <div key={i} className="rounded-2xl p-5 text-left"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <div className="text-2xl mb-2">{item.emoji}</div>
                <p className="font-bold text-white mb-1">{item.title}</p>
                <p className="text-sm text-white/55 leading-relaxed">{item.desc}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── GYIK ─────────────────────────────────────────────── */}
      <FAQSection items={faqItems} />

      {/* ── ZÁRÓ CTA ─────────────────────────────────────────── */}
      <section className="py-16 md:py-24 px-4"
        style={{ background: `linear-gradient(160deg, #0D0517 0%, ${colors.primary}22 50%, #1E0D35 100%)` }}>
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.3)' }}>
            <Sparkles className="w-4 h-4 text-pulse-orange" />
            <span className="text-sm font-bold text-pulse-orange">Ne maradj döntés nélkül</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Kezdd el még ma!</h2>
          <p className="text-white/60 mb-6">Érthetően, lépésről lépésre - ezt a tudást azonnal használni fogod.</p>
          {price &&
            <p className="text-4xl md:text-5xl font-black mb-8" style={{ color: colors.primary }}>{formatPrice(price)}</p>
          }
          {ctaType === 'checkout' && price &&
            <BuyButton courseName={title} price={price}
              className="inline-flex items-center gap-2 px-10 py-4 rounded-xl text-white font-black text-lg mb-4"
              style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`, boxShadow: `0 8px 32px ${colors.primary}44` }}>
              {isPackage ? 'Megrendelem' : 'Megveszem a tanfolyamot'} <ArrowRight className="w-5 h-5" />
            </BuyButton>
          }
          {ctaType === 'questionnaire' && questionnaireLink &&
            <Link to={questionnaireLink}
              className="inline-flex items-center gap-2 px-10 py-4 rounded-xl text-white font-black text-lg mb-4"
              style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`, boxShadow: `0 8px 32px ${colors.primary}44` }}>
              Kitöltöm a kérdőívet <ArrowRight className="w-5 h-5" />
            </Link>
          }
          <div>
            <Link to="/esemenyek" className="text-white/45 text-sm hover:text-white transition-colors">
              Aktuális időpontok megtekintése <ArrowRight className="w-3 h-3 inline" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── STICKY MOBILE BAR ────────────────────────────────── */}
      {price && ctaType === 'checkout' &&
        <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden shadow-2xl"
          style={{ background: 'linear-gradient(135deg, #0D0517, #1E0D35)' }}>
          <div className="px-4 py-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-white/70 text-xs truncate">{title}</p>
              <p className="font-black text-base" style={{ color: colors.primary }}>{formatPrice(price)}</p>
            </div>
            <BuyButton courseName={title} price={price}
              className="shrink-0 px-5 py-2.5 rounded-xl text-white font-black text-sm"
              style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`, boxShadow: `0 4px 16px ${colors.primary}44` }}>
              Megveszem
            </BuyButton>
          </div>
        </div>
      }
    </div>
  );
}