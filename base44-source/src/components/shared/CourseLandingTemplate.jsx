import React, { useEffect } from 'react';
import { trackCourseView } from '../../lib/analytics';
import BuyButton from './BuyButton';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle, Users, Target, BookOpen, Sparkles, ArrowRight,
  ShieldCheck, Clock, Heart, Star, MessageCircle, TrendingUp } from
'lucide-react';
import SectionWrapper from './SectionWrapper';
import CTAButton from './CTAButton';
import FAQSection from './FAQSection';
import CTASection from './CTASection';
import { formatPrice } from '../../lib/courseData';
import { getCourseBySlug, getActivePrice } from '../../data';

const DEFAULT_HERO_IMAGE = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80';

const REASSURANCE_DEFAULTS = [
'Nem kell előzetes digitális tudás',
'Érthetően, emberi tempóban haladunk',
'Lépésről lépésre, türelmesen végigmegyünk minden témán',
'Kérdezni mindig lehet - nincs "hülye" kérdés'];


const TRUST_BADGES = [
{ icon: ShieldCheck, label: 'Kezdőknek is tökéletes' },
{ icon: Heart, label: 'Emberi tempó, türelmesen' },
{ icon: TrendingUp, label: 'Azonnali, gyakorlati tudás' }];


export default function CourseLandingTemplate({
  icon: Icon,
  title,
  promise,
  subtitle,
  audience = [],
  problem,
  learnings = [],
  modules = [],
  result,
  whyNow,
  faq = [],
  ctaLabel = 'Jelentkezem',
  ctaPath = '/kapcsolat',
  relatedCourses = [],
  isService = false,
  price,
  stripeLink,
  image,
  testimonials = [],
  reassurance,
  packageItems = [],
  originalPrice,
  saving,
  courseSlug
}) {
  useEffect(() => {
    if (title) trackCourseView(title);
    window.scrollTo(0, 0);
  }, [title]);

  const heroImage = image || DEFAULT_HERO_IMAGE;
  const reassuranceItems = reassurance || REASSURANCE_DEFAULTS;

  // Központi árlogika: ha van courseSlug, a katalógusból származó árat használjuk
  const centralizedCourse = courseSlug ? getCourseBySlug(courseSlug) : null;
  const centralizedPriceInfo = centralizedCourse ? getActivePrice(centralizedCourse, null) : null;
  const effectivePrice = centralizedPriceInfo?.current ?? price ?? null;
  const effectiveOriginalPrice = centralizedPriceInfo?.original ?? originalPrice ?? null;
  const priceLabel = centralizedPriceInfo?.label || '';
  const effectiveSaving = (effectiveOriginalPrice && effectivePrice && effectiveOriginalPrice > effectivePrice)
    ? (effectiveOriginalPrice - effectivePrice) : (saving || 0);

  return (
    <div className="pb-14 md:pb-0">
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-10 pb-16 md:pt-16 md:pb-20 px-4" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="absolute inset-0 gradient-blob-purple opacity-20" style={{ top: '10%', left: '55%', width: '60%', height: '70%' }} />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left: text */}
            <div>
              {Icon &&
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.1 }}
              className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pulse-orange to-deep-purple flex items-center justify-center mb-5">
                  <Icon className="w-7 h-7 text-white" />
                </motion.div>
              }
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight mb-3">
                {title}
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-white/90 font-semibold mb-3">
                {promise}
              </motion.p>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
              className="text-base text-white/65 leading-relaxed mb-6">
                {subtitle}
              </motion.p>

              {/* Trust badges */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-2 mb-7">
                {TRUST_BADGES.map(({ icon: BadgeIcon, label }) =>
                <div key={label} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold" style={{ background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.85)' }}>
                    <BadgeIcon className="w-3.5 h-3.5 text-pulse-orange" />
                    {label}
                  </div>
                )}
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
              className="flex flex-wrap gap-3">
                {effectivePrice ?
                <BuyButton courseName={title} price={effectivePrice}
                className="inline-flex items-center gap-2 px-6 py-3.5 md:px-10 md:py-5 rounded-2xl text-white font-black text-base md:text-lg transition-all hover:scale-105 hover:brightness-110 w-full sm:w-auto justify-center"
                style={{ background: 'linear-gradient(135deg,#FF7A1A,#EA5C00)', boxShadow: '0 8px 36px rgba(255,122,26,0.55)' }}>
                    🛒 Megveszem - {effectivePrice.toLocaleString('hu-HU')} Ft
                  </BuyButton> :

                <CTAButton to={ctaPath} size="lg">{ctaLabel}</CTAButton>
                }
                <CTAButton to="/konzultacio" variant="outline" size="lg" icon={false}>
                  <MessageCircle className="w-4 h-4" />
                  Kérdésem van
                </CTAButton>
              </motion.div>
            </div>

            {/* Right: image */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            className="hidden lg:block relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img src={heroImage} alt={title} className="w-full h-80 object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-purple/20 to-transparent" />
              </div>
              {/* Floating card */}
              {effectivePrice &&
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl border border-soft-border px-5 py-4">
                  <p className="text-xs text-muted-foreground mb-0.5">Tanfolyam ára</p>
                  {effectiveOriginalPrice && effectiveOriginalPrice > effectivePrice &&
                    <p className="text-sm text-graphite/40 line-through">{formatPrice(effectiveOriginalPrice)}</p>
                  }
                  <p className="text-2xl font-black text-pulse-orange">{effectivePrice.toLocaleString('hu-HU')} Ft</p>
                  {priceLabel &&
                    <p className="text-xs font-bold text-green-600 mt-0.5">{priceLabel}</p>
                  }
                </div>
              }
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── REASSURANCE BAR ──────────────────────────────────── */}
      <div className="bg-deep-purple/5 border-y border-soft-border py-5 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {reassuranceItems.map((item, i) =>
          <div key={i} className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-pulse-orange mt-0.5 shrink-0" />
              <p className="text-xs font-medium text-graphite/80 leading-relaxed">{item}</p>
            </div>
          )}
        </div>
      </div>

      {/* ── AUDIENCE (Kinek szól?) ────────────────────────────── */}
      {audience.length > 0 &&
      <SectionWrapper>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-orange/60 mb-4">
                <Users className="w-4 h-4 text-pulse-orange" />
                <span className="text-sm font-bold text-pulse-orange">Neked való?</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-deep-purple">Kinek szól ez a kihívás?</h2>
              <p className="text-muted-foreground mt-2">Ha valamelyik pontot felismered magadban, ez a tanfolyam biztosan segíteni fog.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {audience.map((item, i) =>
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="flex items-start gap-3 bg-white rounded-2xl border border-soft-border p-4 hover:border-pulse-orange/30 hover:shadow-md transition-all">
                  <div className="w-7 h-7 rounded-full bg-light-orange flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-4 h-4 text-pulse-orange" />
                  </div>
                  <span className="text-graphite font-medium leading-relaxed">{item}</span>
                </motion.div>
            )}
            </div>
          </div>
        </SectionWrapper>
      }

      {/* ── PROBLEM ──────────────────────────────────────────── */}
      {problem &&
      <SectionWrapper alt>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-6">
              <Target className="w-10 h-10 text-pulse-orange mx-auto mb-3" />
              <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-4">Milyen problémát old meg?</h2>
            </div>
            <div className="bg-white rounded-3xl border border-soft-border p-6 md:p-8 shadow-sm">
              <p className="text-lg text-muted-foreground leading-relaxed text-center">{problem}</p>
            </div>
          </div>
        </SectionWrapper>
      }

      {/* ── "NEM KELL FÉLNI" ─────────────────────────────────── */}
      <section className="py-12 px-4" style={{ background: 'linear-gradient(135deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
          style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.35)' }}>
            <Heart className="w-4 h-4 text-pulse-orange" />
            <span className="text-sm font-bold text-pulse-orange">Nem kell félni tőle</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-3">
            „Ez végre nekem is érthető lesz."
          </h2>
          <p className="text-white/65 text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            Sokan gondolják, hogy „nem elég ügyesek" vagy „már késő elkezdeni". Ez nem igaz.
            A tanfolyam kifejezetten úgy van felépítve, hogy bárki megértse - technikai előképzettség nélkül is.
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
            { emoji: '🚶', title: 'Lépésről lépésre', desc: 'Semmit nem ugrunk át. Minden lépést elmagyarázunk.' },
            { emoji: '🙋', title: 'Kérdezhetsz bármit', desc: 'Nincs „felesleges" kérdés. Minden kétséged eloszlatjuk.' },
            { emoji: '⏱️', title: 'A saját tempódban', desc: 'Nem kell versenyezni. Mindenki a saját ütemében halad.' }].
            map((item, i) =>
            <div key={i} className="rounded-2xl p-5 text-left" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <div className="text-2xl mb-2">{item.emoji}</div>
                <p className="font-bold text-white mb-1">{item.title}</p>
                <p className="text-sm text-white/55 leading-relaxed">{item.desc}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── LEARNINGS ────────────────────────────────────────── */}
      {learnings.length > 0 &&
      <SectionWrapper>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-orange/60 mb-4">
                <BookOpen className="w-4 h-4 text-pulse-orange" />
                <span className="text-sm font-bold text-pulse-orange">Tanfolyam tartalma</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-deep-purple">
                {isService ? 'Miben segítünk?' : 'Mit fogsz megtanulni?'}
              </h2>
              <p className="text-muted-foreground mt-2">Ezeket a tudásokat viszed haza a tanfolyam végére.</p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {learnings.map((item, i) =>
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.04 }}
            className="flex items-start gap-3 bg-white rounded-2xl border border-soft-border p-4 hover:shadow-md hover:border-pulse-orange/20 transition-all">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-pulse-orange/20 to-deep-purple/10 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-xs font-black text-pulse-orange">{i + 1}</span>
                  </div>
                  <span className="text-graphite leading-relaxed">{item}</span>
                </motion.div>
            )}
            </div>
          </div>
        </SectionWrapper>
      }

      {/* ── MODULES ──────────────────────────────────────────── */}
      {modules.length > 0 &&
      <SectionWrapper alt>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-2 text-center">
              {isService ? 'Hogyan működik?' : 'Témakörök, modulok'}
            </h2>
            <p className="text-center text-muted-foreground mb-8">A tanfolyam ezen fejezeteken vezet végig.</p>
            <div className="space-y-3">
              {modules.map((mod, i) =>
            <motion.div key={i} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.05 }}
            className="flex items-center gap-4 bg-white rounded-2xl border border-soft-border p-4 hover:shadow-md transition-all">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pulse-orange/20 to-deep-purple/10 flex items-center justify-center shrink-0">
                    <span className="font-black text-deep-purple">{i + 1}</span>
                  </div>
                  <span className="font-medium text-graphite">{mod}</span>
                </motion.div>
            )}
            </div>
          </div>
        </SectionWrapper>
      }

      {/* ── RESULT ───────────────────────────────────────────── */}
      {result &&
      <SectionWrapper>
          <div className="max-w-3xl mx-auto text-center">
            <Sparkles className="w-10 h-10 text-pulse-orange mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-4">
              {isService ? 'Milyen eredményt kapsz?' : 'Mit kapsz a végére?'}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">{result}</p>
            {!effectivePrice &&
          <CTAButton to={ctaPath} size="lg">{ctaLabel}</CTAButton>
          }
          </div>
        </SectionWrapper>
      }

      {/* ── TESTIMONIALS ─────────────────────────────────────── */}
      {testimonials.length > 0 &&
      <SectionWrapper alt>
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-black text-deep-purple text-center mb-8">Mit mondanak rólunk</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {testimonials.map((t, i) =>
            <div key={i} className="bg-white rounded-2xl border border-soft-border p-5">
                  <div className="flex mb-3">
                    {[...Array(5)].map((_, si) => <Star key={si} className="w-4 h-4 text-amber-400 fill-amber-400" />)}
                  </div>
                  <p className="text-sm text-graphite/80 leading-relaxed mb-4">„{t.text}"</p>
                  <div>
                    <p className="text-sm font-bold text-graphite">{t.name}</p>
                    {t.role && <p className="text-xs text-muted-foreground">{t.role}</p>}
                  </div>
                </div>
            )}
            </div>
          </div>
        </SectionWrapper>
      }

      {/* ── PACKAGE BREAKDOWN ─────────────────────────────────── */}
      {packageItems.length > 0 && effectivePrice &&
      <SectionWrapper>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-orange/60 mb-4">
              <Sparkles className="w-4 h-4 text-pulse-orange" />
              <span className="text-sm font-bold text-pulse-orange">Csomag tartalma</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple">Ezekből a tanfolyamokból áll össze</h2>
            <p className="text-muted-foreground mt-2">Ha külön-külön vásárolnád meg, ennyit fizetnél. A csomagárral jelentősen spórolsz.</p>
          </div>

          <div className="bg-white rounded-3xl border border-soft-border shadow-lg overflow-hidden">
            {/* Individual courses */}
            <div className="divide-y divide-soft-border">
              {packageItems.map((item, i) =>
              <div key={i} className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-warm-pearl/50 transition-colors">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-pulse-orange/15 to-deep-purple/10 flex items-center justify-center shrink-0">
                    <span className="text-xs font-black text-pulse-orange">{i + 1}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-graphite truncate">{item.name}</p>
                    {item.duration &&
                    <p className="text-xs text-muted-foreground">{item.duration}</p>
                    }
                    {item.bonus &&
                    <p className="text-xs font-semibold text-green-600">⭐ Bónusz tartalom</p>
                    }
                  </div>
                </div>
                <span className="font-bold text-graphite shrink-0">{formatPrice(item.price)}</span>
              </div>
              )}
            </div>

            {/* Totals */}
            <div className="bg-gradient-to-r from-pulse-orange/5 to-deep-purple/5 px-5 py-5 space-y-3 border-t-2 border-pulse-orange/20">
              {effectiveOriginalPrice &&
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Önállóan vásárolva:</span>
                <span className="text-lg font-bold text-graphite/60 line-through">{formatPrice(effectiveOriginalPrice)}</span>
              </div>
              }
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-graphite">Csomagár:</span>
                <span className="text-2xl font-black text-pulse-orange">{formatPrice(effectivePrice)}</span>
              </div>
              {effectiveSaving &&
              <div className="flex items-center justify-between pt-2 border-t border-soft-border">
                <span className="text-sm font-bold text-green-700">↓ Spórolsz:</span>
                <span className="text-xl font-black text-green-600">{formatPrice(effectiveSaving)}</span>
              </div>
              }
            </div>
          </div>

          <p className="text-center text-xs text-muted-foreground mt-4">
            A csomag megvásárlásával {effectiveSaving ? formatPrice(effectiveSaving) + ' Ft-ot spórolsz' : 'jelentősen spórolsz'} az egyedi vásárláshoz képest.
          </p>
        </div>
      </SectionWrapper>
      }

      {/* ── PRICE BLOCK ──────────────────────────────────────── */}
      {effectivePrice &&
      <SectionWrapper alt>
          <div className="max-w-lg mx-auto">
            <div className="bg-white rounded-3xl border-2 border-pulse-orange/20 shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-pulse-orange/10 to-deep-purple/5 px-6 pt-6 pb-4 text-center border-b border-soft-border">
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-1">Tanfolyam ára</p>
                {effectiveOriginalPrice && effectiveOriginalPrice > effectivePrice &&
                  <p className="text-graphite/40 text-sm line-through mb-1">{formatPrice(effectiveOriginalPrice)}</p>
                }
                <p className="text-4xl sm:text-5xl font-black text-pulse-orange">{effectivePrice.toLocaleString('hu-HU')} Ft</p>
                {priceLabel &&
                  <span className="inline-block text-xs font-bold rounded-full px-3 py-1 text-white mt-2"
                    style={{ background: centralizedPriceInfo?.hasEarlyBird ? '#10B981' : '#FF7A1A' }}>
                    {priceLabel}
                  </span>
                }
                <p className="text-sm text-muted-foreground mt-1">egyszeri díj · nincs rejtett költség</p>
              </div>
              <div className="px-6 py-5 space-y-3">
                {[
              'Érthetően, lépésről lépésre haladunk',
              'Kérdezni bármikor lehet',
              'Kezdőknek is tökéletes',
              'Azonnali, gyakorlati tudás'].
               map((feature, i) =>
               <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />
                    <span className="text-sm text-graphite">{feature}</span>
                  </div>
              )}
              </div>
              <div className="px-6 pb-6 flex flex-col gap-3">
                <BuyButton courseName={title} price={effectivePrice}
               className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-white font-black text-base"
               style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 6px 24px rgba(255,122,26,0.35)' }}>
                  Kosárba teszem →
                </BuyButton>
                <Link to="/konzultacio"
              className="w-full text-center py-3 rounded-xl text-sm font-semibold border-2 border-deep-purple/20 text-deep-purple/70 hover:border-deep-purple hover:text-deep-purple transition-all">
                  Kérdésem van a tanfolyammal kapcsolatban
                </Link>
              </div>
            </div>
          </div>
        </SectionWrapper>
      }

      {/* ── WHY NOW ──────────────────────────────────────────── */}
      {whyNow &&
      <SectionWrapper>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-4">Miért érdemes most elkezdeni?</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">{whyNow}</p>
          </div>
        </SectionWrapper>
      }

      {/* ── FAQ ──────────────────────────────────────────────── */}
      {faq.length > 0 && <FAQSection items={faq} />}

      {/* ── BOTTOM CTA ───────────────────────────────────────── */}
      {effectivePrice ?
      <section className="py-16 md:py-24 px-4" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
          <div className="max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
          style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.3)' }}>
              <Sparkles className="w-4 h-4 text-pulse-orange" />
              <span className="text-sm font-bold text-pulse-orange">Készen állsz?</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Kezdd el még ma!</h2>
            <p className="text-white/60 mb-6">Érthetően, lépésről lépésre - ezt a tudást azonnal használni fogod.</p>
            {effectiveOriginalPrice && effectiveOriginalPrice > effectivePrice &&
              <p className="text-lg text-white/65 line-through mb-2">{formatPrice(effectiveOriginalPrice)}</p>
            }
            <p className="text-3xl md:text-5xl font-black text-pulse-orange mb-8">{effectivePrice.toLocaleString('hu-HU')} Ft</p>
            <BuyButton courseName={title} price={effectivePrice}
            className="inline-flex items-center gap-2 px-6 py-3.5 sm:px-10 sm:py-4 rounded-xl text-white font-black text-base sm:text-lg mb-4 w-full sm:w-auto justify-center"
            style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 8px 32px rgba(255,122,26,0.4)' }}>
             Megveszem a tanfolyamot →
            </BuyButton>
            <div>
              <a href="/konzultacio" className="text-white/45 text-sm hover:text-white transition-colors">
                Inkább konzultációt kérek →
              </a>
            </div>
          </div>
        </section> :

      <CTASection
        title="Kezdd ott, ahol most tartasz."
        buttons={[
        { label: ctaLabel, to: ctaPath },
        { label: 'Konzultációt kérek', to: '/konzultacio' }]
        } />

      }

      {/* ── RELATED ──────────────────────────────────────────── */}
      {relatedCourses.length > 0 &&
      <SectionWrapper alt>
          <h2 className="text-2xl font-black text-deep-purple text-center mb-8">Kapcsolódó tanfolyamok</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {relatedCourses.map((c, i) =>
          <Link key={i} to={c.path}
          className="inline-flex items-center gap-2 px-5 py-3 bg-white rounded-2xl border border-soft-border hover:border-pulse-orange hover:shadow-md transition-all text-sm font-semibold text-graphite">
                {c.label} <ArrowRight className="w-4 h-4 text-pulse-orange" />
              </Link>
          )}
          </div>
        </SectionWrapper>
      }

      {/* ── STICKY MOBILE BAR ────────────────────────────────── */}
      {effectivePrice &&
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden shadow-2xl"
      style={{ background: 'linear-gradient(135deg, #0D0517, #1E0D35)', paddingBottom: 'env(safe-area-inset-bottom)' }}>
          <div className="px-4 py-2.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-white/70 text-xs truncate">{title}</p>
              <p className="text-pulse-orange font-black text-base">{effectivePrice.toLocaleString('hu-HU')} Ft</p>
            </div>
            <BuyButton courseName={title} price={effectivePrice}
          className="shrink-0 px-4 py-2 rounded-xl text-white font-black text-sm"
          style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 4px 16px rgba(255,122,26,0.4)' }}>
              Megveszem →
            </BuyButton>
          </div>
        </div>
      }
    </div>);

}