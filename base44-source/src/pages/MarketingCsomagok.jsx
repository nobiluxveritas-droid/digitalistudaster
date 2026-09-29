import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle, ArrowRight, Sparkles, TrendingUp, BarChart2,
  MessageCircle, Zap, Star, Target, Megaphone
} from 'lucide-react';
import { addToCart, clearCart } from '../lib/cart';
import SectionWrapper from '../components/shared/SectionWrapper';

const PACKAGES = [
  {
    id: 'start',
    name: 'Start',
    tagline: 'Induláshoz',
    price: '99.000',
    desc: 'Kisebb vállalkozásoknak, induló online jelenléthez vagy első kampányokhoz.',
    color: '#0EA5E9',
    featured: false,
    items: [
      'Alap marketing konzultáció',
      'Kampányirány kijelölése',
      'Alap hirdetési struktúra',
      'Egyszerű kreatív- és szövegjavaslatok',
      'Havi alap riport',
      'Egyedileg beállított hirdetési költség / marketingmunka arány',
    ],
    cta: 'Érdekel a Start csomag',
  },
  {
    id: 'novekedes',
    name: 'Növekedés',
    tagline: 'Tudatos növekedéshez',
    price: '199.000',
    desc: 'Már működő vállalkozásoknak, akik rendszeresebb, tudatosabb online jelenlétet szeretnének.',
    color: '#7C3AED',
    featured: false,
    items: [
      'Kampánytervezés',
      'Facebook / Instagram vagy Google hirdetési alapbeállítások',
      'Célcsoport pontosítás',
      'Kreatív- és szövegkészítés',
      'Havi optimalizálás',
      'Havi riport és javaslatok',
      'Egyedi költségarány beállítás',
    ],
    cta: 'Kérem a Növekedés csomagot',
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'Ajánlott',
    price: '299.000',
    desc: 'Azoknak, akik már nem csak jelen lenni szeretnének, hanem valódi rendszert építenének.',
    color: '#F97316',
    featured: true,
    items: [
      'Komplett kampánystratégia',
      'Hirdetési kampányok kezelése',
      'Több kreatív és szövegverzió',
      'Landing oldal vagy értékesítési oldal javaslatok',
      'Alap e-mail automatizációs irány',
      'Remarketing stratégia',
      'Havi riport és optimalizálási terv',
      'Egyedi hirdetési költség / marketingmunka arány',
    ],
    cta: 'Ezt választom',
  },
  {
    id: 'business',
    name: 'Business',
    tagline: 'Komolyabb kampányokhoz',
    price: '599.000',
    desc: 'Komolyabb növekedési célokhoz, több kampánnyal, több csatornával és átgondolt értékesítési rendszerrel.',
    color: '#059669',
    featured: false,
    items: [
      'Részletes marketing stratégia',
      'Többcsatornás kampánykezelés',
      'Facebook / Instagram / Google kampányok',
      'Landing oldal struktúra és szöveg',
      'Kreatív koncepciók',
      'E-mail automatizációk tervezése',
      'Funnel optimalizálás',
      'Havi részletes riport',
      'Rendszeres konzultáció',
      'Egyedi költségarány beállítás',
    ],
    cta: 'Konzultációt kérek',
  },
  {
    id: 'scale',
    name: 'Scale',
    tagline: 'Skálázáshoz',
    price: '899.000',
    desc: 'Nagyobb növekedési célokhoz, intenzív kampányokhoz, komplex értékesítési rendszerhez.',
    color: '#EF4444',
    featured: false,
    items: [
      'Teljes marketing stratégia',
      'Több kampány párhuzamos kezelése',
      'Hirdetési rendszer felépítése és optimalizálása',
      'Landing oldalak / értékesítési oldalak irányítása',
      'Komplex kreatív- és szövegstratégia',
      'Automatizációs rendszer tervezése',
      'Remarketing és újracélzási kampányok',
      'Mérési rendszer / analitika ellenőrzése',
      'Kiemelt havi riport',
      'Rendszeres stratégiai egyeztetés',
      'Egyedi hirdetési költség / marketingmunka arány',
    ],
    cta: 'Scale csomagot kérek',
  },
];

const TRUST_ITEMS = [
  { icon: Target, label: 'Egyedi stratégia' },
  { icon: BarChart2, label: 'Mérhető kampányok' },
  { icon: Sparkles, label: 'Átlátható havi keret' },
  { icon: Zap, label: 'Kreatív és szöveg támogatás' },
  { icon: TrendingUp, label: 'Hirdetési rendszer építés' },
  { icon: Star, label: 'Folyamatos optimalizálás' },
  { icon: Megaphone, label: 'Növekedésre tervezett online jelenlét' },
];

function PackageCard({ pkg, index }) {
  const navigate = useNavigate();

  const handleBuy = () => {
    clearCart();
    addToCart({
      id: `marketing-${pkg.id}`,
      title: `${pkg.name} Marketing csomag`,
      price: parseInt(pkg.price.replace('.', '')),
    });
    navigate('/checkout');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`relative flex flex-col rounded-3xl overflow-hidden transition-all duration-300 ${
        pkg.featured
          ? 'shadow-2xl ring-2 ring-pulse-orange scale-[1.02]'
          : pkg.id === 'scale'
            ? 'shadow-2xl ring-2 ring-red-500/60'
            : 'shadow-lg hover:shadow-xl'
      }`}
      style={{
        background: pkg.featured
          ? 'linear-gradient(160deg, #1A0D35 0%, #2D1060 100%)'
          : pkg.id === 'scale'
            ? 'linear-gradient(160deg, #2D0A0A 0%, #450E0E 100%)'
            : 'rgba(255,255,255,0.06)',
        border: (pkg.featured || pkg.id === 'scale') ? 'none' : '1px solid rgba(255,255,255,0.1)',
        backdropFilter: 'blur(8px)',
      }}
    >
      {/* Top accent */}
      <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${pkg.color}, ${pkg.color}88)` }} />

      {/* Featured badge */}
      {pkg.featured && (
        <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black text-white"
          style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 4px 16px rgba(255,122,26,0.5)' }}>
          <Star className="w-3 h-3 fill-white" /> Ajánlott
        </div>
      )}

      <div className="p-6 flex flex-col flex-1">
        {/* Tag */}
        <span className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-3 self-start"
          style={{ background: `${pkg.color}22`, color: pkg.color }}>
          {pkg.tagline}
        </span>

        {/* Name */}
        <h3 className="text-xl font-black text-white mb-1">{pkg.name} csomag</h3>
        <p className="text-sm text-white/55 leading-relaxed mb-5">{pkg.desc}</p>

        {/* Items - grows to fill space */}
        <ul className="space-y-2.5 flex-1 mb-5">
          {pkg.items.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm">
              <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: pkg.color }} />
              <span className="text-white/75 leading-snug">{item}</span>
            </li>
          ))}
        </ul>

        {/* Price + CTA - always pinned to bottom */}
        <div className="mt-auto pt-4 border-t border-white/10">
          <div className="flex items-baseline gap-1 mb-1">
            <span className="text-3xl font-black text-white">{pkg.price}</span>
            <span className="text-white/60 text-sm font-semibold">Ft / hó</span>
          </div>
          <p className="text-xs text-white/35 mb-4">Havi marketing keret - egyedi stratégia alapján</p>
        </div>

        <button onClick={handleBuy}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-[1.02] hover:brightness-110 cursor-pointer"
          style={pkg.featured
            ? { background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', color: '#fff', boxShadow: '0 6px 24px rgba(255,122,26,0.4)' }
            : pkg.id === 'scale'
              ? { background: 'linear-gradient(135deg,#DC2626,#991B1B)', color: '#fff', boxShadow: '0 6px 24px rgba(220,38,38,0.35)' }
              : { background: `${pkg.color}20`, color: pkg.color, border: `1.5px solid ${pkg.color}50` }
          }>
          Megveszem <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}

export default function MarketingCsomagok() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden py-20 md:py-28 px-4"
        style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 60%, #0A1628 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', transform: 'translate(35%, -35%)' }} />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-10"
            style={{ background: 'radial-gradient(circle, #F97316 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 border"
            style={{ background: 'rgba(249,115,22,0.15)', borderColor: 'rgba(249,115,22,0.4)' }}>
            <Megaphone className="w-4 h-4 text-pulse-orange" />
            <span className="text-sm font-semibold text-pulse-orange">Havi marketing csomagok</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black text-white leading-tight mb-5">
            Válassz marketing csomagot{' '}
            <span style={{ background: 'linear-gradient(90deg, #F97316, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              a vállalkozásod növekedéséhez
            </span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className="text-lg text-white/65 max-w-2xl mx-auto mb-8 leading-relaxed">
            Akár most indítod a vállalkozásod online jelenlétét, akár már működő kampányaidat szeretnéd szintre léptetni, segítünk felépíteni egy átlátható, mérhető és eredményorientált marketing rendszert.
          </motion.p>

          {/* Magyarázó info box */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto rounded-2xl p-5 text-left"
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.15)' }}>
            <div className="flex gap-3 items-start">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                style={{ background: 'rgba(249,115,22,0.2)' }}>
                <Sparkles className="w-4 h-4 text-pulse-orange" />
              </div>
              <div>
                <p className="text-sm font-bold text-white mb-1">A csomagok havi marketing keretet jelentenek</p>
                <p className="text-sm text-white/55 leading-relaxed">
                  Minden együttműködés elején rövid konzultáció és célmeghatározás alapján döntjük el, hogy az adott összegből mekkora rész menjen hirdetési költésre, és mekkora rész jusson marketingmunkára - kampánytervezésre, kreatívokra, szövegírásra, automatizációra vagy landing oldalakra. Így nem sabloncsomagot kapsz, hanem a vállalkozásod helyzetéhez igazított rendszert.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="py-16 md:py-20 px-4" style={{ background: 'linear-gradient(180deg, #0D0517 0%, #130A2A 100%)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-5 items-stretch">
            {PACKAGES.map((pkg, i) => (
              <PackageCard key={pkg.id} pkg={pkg} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* HOGYAN OSZLIK MEG A KERET */}
      <section className="py-14 px-4" style={{ background: 'linear-gradient(135deg, #0A1628 0%, #130A2A 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="rounded-3xl overflow-hidden border" style={{ borderColor: 'rgba(249,115,22,0.25)' }}>
            <div className="px-8 py-5 border-b flex items-center gap-3"
              style={{ background: 'rgba(249,115,22,0.1)', borderColor: 'rgba(249,115,22,0.2)' }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)' }}>
                <BarChart2 className="w-4 h-4 text-white" />
              </div>
              <h2 className="text-lg font-black text-white">Hogyan oszlik meg a havi keret?</h2>
            </div>
            <div className="px-8 py-7" style={{ background: 'rgba(255,255,255,0.04)' }}>
              <p className="text-white/75 leading-relaxed mb-5">
                A havi keret <strong className="text-white">nem automatikusan teljes egészében hirdetési költés.</strong> Az együttműködés elején közösen meghatározzuk, hogy az adott összegből mennyi menjen közvetlen hirdetési költségre, és mennyi jusson a háttérmunkára: kampánykezelésre, kreatívokra, szövegírásra, automatizációra, landing oldalakra, elemzésre és optimalizálásra.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 mb-5">
                <div className="rounded-2xl p-4" style={{ background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.25)' }}>
                  <p className="text-sm font-bold text-purple-300 mb-1">🚀 Induló vállalkozásnál</p>
                  <p className="text-sm text-white/60">Több háttérmunkára lehet szükség: stratégia, kreatívok, landing oldal - kisebb arányú közvetlen hirdetési költéssel.</p>
                </div>
                <div className="rounded-2xl p-4" style={{ background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.25)' }}>
                  <p className="text-sm font-bold text-pulse-orange mb-1">📈 Már működő rendszernél</p>
                  <p className="text-sm text-white/60">Nagyobb arány mehet hirdetési költésre, ahol az alap már ki van dolgozva és a rendszer skálázható.</p>
                </div>
              </div>
              <p className="text-sm text-white/45 text-center font-semibold">Ez minden esetben egyedileg kerül meghatározásra - konzultáció alapján.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BIZALOM - NEM CSAK HIRDETÉS */}
      <section className="py-16 px-4" style={{ background: 'linear-gradient(135deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
              style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.35)' }}>
              <TrendingUp className="w-4 h-4 text-pulse-orange" />
              <span className="text-sm font-bold text-pulse-orange">A megközelítés</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
              Nem csak hirdetést kapsz, hanem rendszert
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto leading-relaxed">
              A cél nem az, hogy „elindítsunk pár kampányt", aztán reménykedjünk. A cél egy olyan marketing rendszer felépítése, amelyben a hirdetések, a weboldal, a landing oldal, az ajánlat, az e-mail kommunikáció és az ügyfélszerzés egymást támogatják.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRUST_ITEMS.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="flex items-center gap-3 rounded-2xl p-4"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: 'linear-gradient(135deg, rgba(255,122,26,0.2), rgba(124,58,237,0.2))' }}>
                  <item.icon className="w-4 h-4 text-pulse-orange" />
                </div>
                <span className="text-sm font-semibold text-white/80">{item.label}</span>
              </motion.div>
            ))}
            {/* Extra CTA card */}
            <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: TRUST_ITEMS.length * 0.07 }}
              className="flex items-center justify-center rounded-2xl p-4 border-2 border-dashed"
              style={{ borderColor: 'rgba(249,115,22,0.35)' }}>
              <span className="text-xs font-bold text-pulse-orange text-center">Egyedileg, a te céljaidra szabva</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ZÁRÓ CTA */}
      <section className="py-20 md:py-28 px-4" style={{ background: 'linear-gradient(160deg, #0A1628 0%, #0D0517 100%)' }}>
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
            style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.3)' }}>
            <MessageCircle className="w-4 h-4 text-pulse-orange" />
            <span className="text-sm font-bold text-pulse-orange">Nem tudod, melyik csomag lenne jó?</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
            Nézzük meg együtt, melyik a legmegfelelőbb
          </h2>
          <p className="text-white/60 mb-8 leading-relaxed max-w-xl mx-auto">
            Semmi gond. Egy rövid konzultáción megnézzük, hol tart most a vállalkozásod, milyen céljaid vannak, és milyen marketing kerettel érdemes elindulni.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/konzultacio"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-black text-base transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 8px 32px rgba(255,122,26,0.4)' }}>
              <MessageCircle className="w-5 h-5" />
              Ingyenes előzetes konzultációt kérek
            </Link>
            <Link to="/kapcsolat"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl font-semibold text-white/80 hover:text-white transition-all border"
              style={{ borderColor: 'rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.07)' }}>
              <ArrowRight className="w-4 h-4" />
              Ajánlatot kérek
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}