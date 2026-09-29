import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight, GraduationCap, ShoppingCart, Building2, Target, Sparkles,
} from 'lucide-react';
import CartDrawer from '../components/shared/CartDrawer';
import CompanyInquiryForm from '../components/shared/CompanyInquiryForm';
import UpcomingCourses from '../components/courses/UpcomingCourses';
import CourseCatalogCard from '../components/courses/CourseCatalogCard';
import ProgramCard from '../components/courses/ProgramCard';
import CourseFilterPanel from '../components/courses/CourseFilterPanel';
import CompactInterestForm from '../components/events/CompactInterestForm';

import { useCart } from '../lib/cart';
import {
  COURSES, COURSE_CATEGORIES, getActivePrice, getEventsByCourseSlug,
  getUpcomingEvents, enrichEvent,
} from '@/data';
import {
  getCourseLevel, getDurationCategory, getFormatFilterValue,
} from '../lib/courseHelpers';
import HeroCalendarSection from '../components/calendar/HeroCalendarSection';

const TRUST_CARDS = [
  { icon: GraduationCap, title: 'Kezdőknek is érthető', desc: 'Nem kell előzetes tudás, nulláról indulunk.' },
  { icon: Target, title: 'Gyakorlati, nem elméleti', desc: 'Amit tanulsz, azt másnap használod is.' },
  { icon: Building2, title: 'Vállalkozásban is használható', desc: 'Valódi eredmények, nem csak elmélet.' },
];

const CATEGORY_MAP = {
  'ai': 'ai-kepzesek',
  'google': 'google-tanfolyamok',
  'canva': 'canva-kepzesek',
  'weboldal-kihivas': 'weboldal-kihivas',
  'webshop-kihivas': 'webshop-kihivas',
  'vallalkozoi-alapok': 'vallalkozoi-digitalis-alapok',
  'szamitogep': 'okostelefon-szamitogep',
  'okostelefon': 'okostelefon-szamitogep',
};

export default function Courses() {
  const [cartOpen, setCartOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const cartItems = useCart();

  useEffect(() => {
    document.title = 'Tanfolyamok - Google, Canva, AI, Webshop képzések | Digitális TudásTér';
  }, []);

  // Közelgő események a hero naptárhoz (statikus adatokból)
  const upcomingEvents = useMemo(() => getUpcomingEvents(50).map(enrichEvent).filter(Boolean), []);

  // Szűrés és rendezés
  const filteredCourses = useMemo(() => {
    let result = COURSES.filter((c) => !c.isProgram && !c.isService);

    // Search
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      result = result.filter((c) =>
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        (c.promise || '').toLowerCase().includes(q)
      );
    }

    // Course type filter
    if (activeFilters.course?.size > 0) {
      result = result.filter((c) => {
        let matches = false;
        activeFilters.course.forEach((f) => {
          if (c.categorySlug === CATEGORY_MAP[f]) matches = true;
        });
        return matches;
      });
    }

    // Format filter
    if (activeFilters.format?.size > 0) {
      result = result.filter((c) => activeFilters.format.has(getFormatFilterValue(c)));
    }

    // Price filter
    if (activeFilters.price?.size > 0) {
      result = result.filter((c) => {
        const price = getActivePrice(c, null)?.current;
        let matches = false;
        activeFilters.price.forEach((f) => {
          if (f === 'ingyenes' && (price === 0 || c.eventType === 'webinar')) matches = true;
          if (f === 'egyedi' && (price == null || c.isService)) matches = true;
          if (f === 'under-15000' && price > 0 && price < 15000) matches = true;
          if (f === '15000-50000' && price >= 15000 && price < 50000) matches = true;
          if (f === '50000-100000' && price >= 50000 && price < 100000) matches = true;
          if (f === '100000-250000' && price >= 100000 && price < 250000) matches = true;
          if (f === 'over-250000' && price >= 250000) matches = true;
        });
        return matches;
      });
    }

    // Duration filter
    if (activeFilters.duration?.size > 0) {
      result = result.filter((c) => activeFilters.duration.has(getDurationCategory(c)));
    }

    // Level filter
    if (activeFilters.level?.size > 0) {
      result = result.filter((c) => {
        let matches = false;
        activeFilters.level.forEach((f) => {
          if (f === getCourseLevel(c)) matches = true;
          if (f === 'vállalkozó' && c.recommendedForBusiness) matches = true;
        });
        return matches;
      });
    }

    // Business filter
    if (activeFilters.business?.size > 0) {
      result = result.filter((c) => {
        let matches = false;
        activeFilters.business.forEach((f) => {
          if (f === 'vállalkozóknak' && c.recommendedForBusiness) matches = true;
          if (f === 'cégeknek' && getCourseLevel(c) === 'céges') matches = true;
          if (f === 'magánszemélyeknek' && !c.recommendedForBusiness) matches = true;
          if (f === 'kezdőknek' && getCourseLevel(c) === 'kezdő') matches = true;
          if (f === 'újrakezdőknek' && getCourseLevel(c) === 'haladó') matches = true;
          if (f === 'idősebbeknek' && (c.title || '').toLowerCase().includes('idős')) matches = true;
        });
        return matches;
      });
    }

    // Sorting
    if (sortBy !== 'default') {
      result.sort((a, b) => {
        const pa = getActivePrice(a, null)?.current ?? 0;
        const pb = getActivePrice(b, null)?.current ?? 0;
        switch (sortBy) {
          case 'price-asc': return pa - pb;
          case 'price-desc': return pb - pa;
          case 'popular': return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
          case 'earliest': {
            const da = getEventsByCourseSlug(a.slug)[0]?.date || '9999-12-31';
            const db = getEventsByCourseSlug(b.slug)[0]?.date || '9999-12-31';
            return da.localeCompare(db);
          }
          case 'newest': return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
          default: return 0;
        }
      });
    }

    return result;
  }, [activeFilters, searchTerm, sortBy]);

  // Projektprogramok
  const programs = COURSES.filter((c) => c.isProgram);
  // Céges szolgáltatás
  const serviceCourse = COURSES.find((c) => c.isService);

  const scrollToCourses = () => {
    const el = document.getElementById('tanfolyamok');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const scrollToUpcoming = () => {
    const el = document.getElementById('upcoming');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  // Kategorizált tanfolyamok (nem program, nem szolgáltatás)
  const displayCategories = COURSE_CATEGORIES.filter(
    (cat) => cat.slug !== 'ceges-kepzesek'
  );

  return (
    <div>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Floating cart button */}
      {cartItems.length > 0 && (
        <button onClick={() => setCartOpen(true)}
          className="fixed bottom-20 lg:bottom-6 right-4 lg:right-6 z-40 flex items-center gap-2 px-3 py-2.5 sm:px-4 sm:py-3 rounded-2xl text-white font-bold shadow-2xl transition-all hover:scale-105 text-sm"
          style={{ background: '#F97316', boxShadow: '0 8px 32px rgba(249,115,22,0.45)' }}>
          <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5" />
          <span>{cartItems.length} a kosárban</span>
        </button>
      )}

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-20 px-4"
        style={{ background: 'linear-gradient(160deg, #0D0517 0%, #2D1060 40%, #1E0D35 70%, #0A1628 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full opacity-25"
            style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', transform: 'translate(30%, -35%)', filter: 'blur(60px)' }} />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #FF7A1A 0%, transparent 70%)', transform: 'translate(-30%, 30%)', filter: 'blur(50px)' }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 border"
            style={{ background: 'rgba(249,115,22,0.15)', borderColor: 'rgba(249,115,22,0.4)', backdropFilter: 'blur(8px)' }}>
            <GraduationCap className="w-4 h-4 text-pulse-orange" />
            <span className="text-sm font-semibold text-pulse-orange">Tanfolyamok</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-5">
            Digitális tanfolyamok, amiket nem csak megnézel -{' '}
            <span style={{ background: 'linear-gradient(90deg, #FF7A1A, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              használni is fogsz
            </span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-lg text-white/65 max-w-2xl mx-auto mb-8 leading-relaxed">
            AI, Google, Canva, weboldal, webshop és vállalkozói digitális képzések kezdőknek, haladóknak és cégeknek.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="flex flex-wrap justify-center gap-3">
            <button onClick={scrollToUpcoming}
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl text-white font-bold text-base transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 8px 32px rgba(255,122,26,0.4)' }}>
              Következő indulások <ArrowRight className="w-5 h-5" />
            </button>
            <button onClick={scrollToCourses}
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl font-semibold text-white/80 hover:text-white transition-all border"
              style={{ borderColor: 'rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(8px)' }}>
              Összes tanfolyam <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>

        {/* Trust cards */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
          className="relative z-10 max-w-4xl mx-auto mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {TRUST_CARDS.map((item, i) => (
            <div key={i} className="rounded-2xl p-5 text-left"
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)' }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                style={{ background: 'linear-gradient(135deg, rgba(255,122,26,0.2), rgba(124,58,237,0.2))' }}>
                <item.icon className="w-5 h-5 text-pulse-orange" />
              </div>
              <p className="font-bold text-white text-sm mb-1">{item.title}</p>
              <p className="text-xs text-white/70 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </motion.div>

        {/* ── HERO NAPTÁR + KÖVETKEZŐ TANFOLYAM ────────────────── */}
        <HeroCalendarSection events={upcomingEvents} />
      </section>

      {/* ── LEGKÖZELEBBI INDULÓ KÉPZÉSEK ──────────────────────── */}
      <div id="upcoming">
        <UpcomingCourses />
      </div>

      {/* ── SZŰRŐPANEL ───────────────────────────────────────── */}
      <div id="tanfolyamok">
        <CourseFilterPanel
          onFilterChange={setActiveFilters}
          onSearchChange={setSearchTerm}
          onSortChange={setSortBy}
          resultCount={filteredCourses.length}
        />
      </div>

      {/* ── TANFOLYAMKATEGÓRIÁK ÉS KÁRTYÁK ───────────────────── */}
      <section className="py-12 px-4 bg-warm-pearl">
        <div className="max-w-7xl mx-auto">
          {filteredCourses.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-soft-border">
              <p className="text-graphite/60 font-semibold mb-2">Nincs megjeleníthető tanfolyam ezzel a szűrővel</p>
              <p className="text-graphite/40 text-sm">Próbálj meg más szűrőket választani</p>
            </div>
          ) : (
            displayCategories.map((category) => {
              const courses = filteredCourses.filter((c) => c.categorySlug === category.slug);
              if (courses.length === 0) return null;

              return (
                <div key={category.slug} id={`cat-${category.slug}`} className="mb-16 last:mb-0 scroll-mt-32">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                      style={{ background: `${category.colors.primary}15` }}>
                      {category.icon}
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl md:text-2xl font-black text-graphite">{category.name}</h2>
                      <p className="text-sm text-graphite/50">{category.description}</p>
                    </div>
                    <span className="hidden sm:inline-block text-xs font-bold px-3 py-1 rounded-full"
                      style={{ background: `${category.colors.primary}15`, color: category.colors.primary }}>
                      {courses.length} tanfolyam
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
                    {courses.map((course) => (
                      <CourseCatalogCard key={course.id} course={course} />
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* ── PROJEKTPROGRAMOK ──────────────────────────────────── */}
      {programs.length > 0 && (
        <section className="py-16 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: '#FF7A1A15' }}>
                <Target className="w-6 h-6 text-pulse-orange" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-black text-graphite">Projektprogramok és kihívások</h2>
                <p className="text-graphite/60 mt-1">Többnapos, intenzív képzések valódi eredményekkel</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {programs.map((program) => (
                <ProgramCard key={program.id} course={program} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CÉGES KÉPZÉSEK ────────────────────────────────────── */}
      <section id="cat-ceges-kepzesek" className="py-16 px-4 scroll-mt-32"
        style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <motion.div initial={{ opacity: 0, y: -10 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 border"
              style={{ background: 'rgba(249,115,22,0.15)', borderColor: 'rgba(249,115,22,0.4)' }}>
              <Building2 className="w-4 h-4 text-pulse-orange" />
              <span className="text-sm font-semibold text-pulse-orange">Cégeknek</span>
            </motion.div>

            <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
              Céges képzést szeretnél több munkatársnak?
            </h2>
            <p className="text-white/65 max-w-2xl mx-auto leading-relaxed mb-8">
              Ha nem egy embernek, hanem egy teljes csapatnak szeretnél gyakorlati digitális képzést, kérj egyedi ajánlatot. A tanfolyamokat a cég működéséhez, a résztvevők tudásszintjéhez és a konkrét célokhoz igazítjuk.
            </p>

            {/* AI Automatizáció szolgáltatás */}
            {serviceCourse && (
              <div className="max-w-xl mx-auto mb-8 rounded-2xl p-6 text-left"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)' }}>
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'linear-gradient(135deg, #FF7A1A, #7C3AED)' }}>
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-bold text-white text-sm">{serviceCourse.title}</h3>
                    <p className="text-xs text-white/70">{serviceCourse.promise}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Link to={serviceCourse.questionnaireLink || serviceCourse.detailsPath}
                    className="flex-1 px-4 py-2.5 rounded-lg text-white font-bold text-sm text-center transition-all hover:scale-105"
                    style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)' }}>
                    Céges ajánlatot kérek
                  </Link>
                  <Link to={serviceCourse.detailsPath}
                    className="px-4 py-2.5 rounded-lg font-bold text-sm border-2 border-white/20 text-white hover:bg-white/12 text-center">
                    Részletek
                  </Link>
                </div>
              </div>
            )}

            {/* Discount cards */}
            <div className="grid sm:grid-cols-2 gap-5 mb-6 max-w-2xl mx-auto">
              <div className="rounded-2xl p-6 text-center"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)' }}>
                <div className="text-2xl font-black text-white mb-1">5-9 fő</div>
                <div className="text-pulse-orange font-bold text-lg mb-1">10% kedvezmény</div>
                <div className="text-white/55 text-sm">minden tanfolyamra</div>
              </div>
              <div className="rounded-2xl p-6 text-center"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)' }}>
                <div className="text-2xl font-black text-white mb-1">10 fő felett</div>
                <div className="text-pulse-orange font-bold text-lg mb-1">15% kedvezmény</div>
                <div className="text-white/55 text-sm">minden tanfolyamra</div>
              </div>
            </div>
          </div>

          <CompanyInquiryForm />
        </div>
      </section>

      {/* ── NEM JÓ AZ IDŐPONT BLOKK ───────────────────────────── */}
      <div id="interest-form" className="scroll-mt-32">
        <CompactInterestForm />
      </div>

      {/* ── ZÁRÓ CTA ──────────────────────────────────────────── */}
      <section className="py-16 px-4"
        style={{ background: 'linear-gradient(135deg, #0D0517 0%, #2D1060 50%, #1E0D35 100%)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>
            <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
              Nem tudod, melyik tanfolyam lenne a legjobb számodra?
            </h2>
            <p className="text-white/60 max-w-xl mx-auto mb-8 leading-relaxed">
              Írj nekem, és segítek megtalálni a számodra megfelelő képzést - akár kezdőként, akár vállalkozóként, akár csapatként.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/kapcsolat"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl text-white font-bold text-base transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 8px 32px rgba(255,122,26,0.4)' }}>
                Kapcsolatfelvétel <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/esemenyek"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-xl font-semibold text-white/80 hover:text-white transition-all border"
                style={{ borderColor: 'rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.07)' }}>
                Összes esemény <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}