import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, CheckCircle, Sparkles, Clock } from 'lucide-react';
import { COURSE_CATEGORIES, getCoursesByCategory } from '../../lib/courseData';
import { getActivePrice, formatPrice } from '../../data';
import CourseCardCompact from '../shared/CourseCardCompact';
import ParallaxImage from '../shared/ParallaxImage';

const HERO_BACKGROUNDS = {
  'google-tanfolyamok': 'linear-gradient(160deg, #0A1428 0%, #0D1B2E 50%, #10243D 100%)',
  'canva-kepzesek': 'linear-gradient(160deg, #0D0517 0%, #1A0B2E 50%, #2D0D5C 100%)',
  'ai-kepzesek': 'linear-gradient(160deg, #0D0517 0%, #1E0D35 50%, #2D1060 100%)',
  'okostelefon-szamitogep': 'linear-gradient(160deg, #0A1428 0%, #0D1F3C 50%, #102746 100%)',
  'webshop-kihivas': 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)',
  'weboldal-kihivas': 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)',
  'vallalkozoi-digitalis-alapok': 'linear-gradient(160deg, #0D0517 0%, #1A1228 50%, #1E0D35 100%)'
};

export default function CategoryCollectionPage({ categorySlug }) {
  const category = COURSE_CATEGORIES.find((c) => c.slug === categorySlug);
  if (!category) return null;

  const courses = getCoursesByCategory(category.slug);
  const heroBg = HERO_BACKGROUNDS[categorySlug] || 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)';
  const prices = courses
    .map((c) => getActivePrice(c, null)?.current)
    .filter((p) => typeof p === 'number' && p > 0);
  const startingPrice = prices.length > 0 ? Math.min(...prices) : null;
  const accent = '#F97316';

  return (
    <div>
      {/* HERO - Dark, two-column with image */}
      <section className="relative overflow-hidden py-16 md:py-24 px-4" style={{ background: heroBg }}>
        {/* Decorative blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-20"
          style={{ background: `radial-gradient(circle, ${category.colors.primary} 0%, transparent 70%)`, transform: 'translate(30%, -30%)', filter: 'blur(60px)' }} />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-15"
          style={{ background: `radial-gradient(circle, ${accent} 0%, transparent 70%)`, transform: 'translate(-30%, 30%)', filter: 'blur(50px)' }} />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* LEFT: Text content */}
            <div>
              




              

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">
                {category.name}
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-lg text-white/70 max-w-xl leading-relaxed mb-8">
                {category.description}
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
              className="flex flex-wrap gap-3">
                <a href="#tanfolyamok"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl text-white font-bold text-base transition-all hover:scale-105"
                style={{ background: `linear-gradient(135deg, ${accent}, #C2410C)`, boxShadow: `0 8px 32px ${accent}55` }}>
                  Tanfolyamok megtekintése <ArrowRight className="w-5 h-5" />
                </a>
                <Link to="/esemenyek"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl font-semibold text-white/80 hover:text-white transition-all border"
                style={{ borderColor: 'rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.07)' }}>
                  <Calendar className="w-4 h-4" /> Aktuális események
                </Link>
              </motion.div>
            </div>

            {/* RIGHT: Image + glassmorphic info card */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            className="hidden md:block relative">
              <div className="absolute -top-6 -right-6 w-48 h-48 rounded-full pointer-events-none"
              style={{ background: `radial-gradient(circle, ${category.colors.primary}40 0%, transparent 70%)` }} />
              <ParallaxImage
                src={category.heroImage}
                alt={category.name}
                speed={0.08}
                className="rounded-2xl shadow-2xl"
                style={{ height: '360px', border: '2px solid rgba(255,255,255,0.1)' }}>
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 50%, rgba(13,5,23,0.6) 100%)' }} />
              </ParallaxImage>

              {/* Glassmorphic info card overlay */}
              <div className="absolute -bottom-5 -left-5 rounded-2xl p-5 shadow-xl"
              style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.5)' }}>
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `linear-gradient(135deg, ${accent}, #C2410C)` }}>
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-graphite/50 font-medium">Elérhető tanfolyamok</p>
                    <p className="text-sm font-bold text-graphite">{courses.length} db tanfolyam</p>
                    {startingPrice &&
                    <p className="text-xs text-graphite/60"> már {formatPrice(startingPrice)}-tól</p>
                    }
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section id="tanfolyamok" className="py-14 md:py-20 px-4 bg-warm-pearl">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4"
            style={{ background: `${category.colors.primary}15` }}>
              <Sparkles className="w-4 h-4" style={{ color: category.colors.primary }} />
              <span className="text-sm font-bold" style={{ color: category.colors.primary }}>{courses.length} tanfolyam</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-graphite mb-2">Válassz tanfolyamot</h2>
            <p className="text-graphite/50">Minden tanfolyamnak saját ajánlóoldala van. Kattints a kártyára a részletekért.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
            {courses.map((course, i) =>
            <CourseCardCompact key={course.id} course={course} onCartClick={() => {}} />
            )}
          </div>

          {/* Trust section */}
          <div className="mt-12 grid sm:grid-cols-3 gap-4">
            {[
            { icon: CheckCircle, text: 'Gyakorlatorientált, érthető' },
            { icon: Sparkles, text: 'Kezdőknek és haladóknak' },
            { icon: Calendar, text: 'Rendszeresen induló csoportok' }].
            map((item, i) =>
            <div key={i} className="flex items-center gap-3 bg-white rounded-2xl border border-soft-border p-4">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${category.colors.primary}15` }}>
                  <item.icon className="w-4 h-4" style={{ color: category.colors.primary }} />
                </div>
                <span className="text-sm font-semibold text-graphite/80">{item.text}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA to events */}
      <section className="py-14 px-4" style={{ background: `linear-gradient(135deg, ${category.colors.primary}22 0%, ${accent}22 100%)` }}>
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-xl md:text-2xl font-black text-graphite mb-3">Nézd meg az induló időpontokat</h2>
          <p className="text-graphite/60 mb-6">A közelgő tanfolyamok és webinárok az Események oldalon találhatók.</p>
          <Link to="/esemenyek"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-bold text-base transition-all hover:scale-105"
          style={{ background: `linear-gradient(135deg, ${accent}, #C2410C)` }}>
            <Calendar className="w-5 h-5" /> Aktuális események megtekintése
          </Link>
        </div>
      </section>
    </div>);

}