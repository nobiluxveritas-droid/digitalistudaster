import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ShoppingCart, CheckCircle, ArrowRight, ChevronDown, ChevronUp,
  Package, CreditCard, Truck, BarChart2, Smartphone, Star,
  Clock, Users, Sparkles, MessageCircle, Globe, Layers
} from 'lucide-react';
import SectionWrapper from '../components/shared/SectionWrapper';
import CTAButton from '../components/shared/CTAButton';
import ContactForm from '../components/shared/ContactForm';

const HERO_IMG = 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&q=80';

const problems = [
  { emoji: '🤷', text: 'Nem tudod, melyik webshop rendszert válaszd - UNAS, Shoprenter, WooCommerce?' },
  { emoji: '📦', text: 'Nem tudod, hogyan strukturáld a termékeidet, kategóriákat, variációkat.' },
  { emoji: '💳', text: 'Nem tudod, milyen fizetési és szállítási módokat kell beállítani.' },
  { emoji: '📱', text: 'Nem tudod, hogyan néz majd ki mobilon - ahol a vásárlók 70%-a vásárol.' },
  { emoji: '💸', text: 'Nem tudod, mennyibe kerül, és mi az, ami tényleg kell most - és mi az, ami ráér.' },
];

const prepItems = [
  {
    icon: Globe,
    title: '3 inspiráló webshop',
    desc: 'Keress 3 webshopot, ami tetszik neked - bármilyen iparágból. A szín, elrendezés, hangulat mind segít.',
    color: '#7C3AED',
  },
  {
    icon: Package,
    title: 'Termékkör és terméklista',
    desc: 'Milyen termékeket árulsz? Hány termékkel indulsz? Van-e méret, szín, variáció? Kb. 2 perc átgondolni.',
    color: '#F97316',
  },
  {
    icon: CreditCard,
    title: 'Fizetési és szállítási elképzelések',
    desc: 'Bankkártyás fizetés, utánvét, csomagpontos szállítás, futár - milyen megoldásokban gondolkozol?',
    color: '#0EA5E9',
  },
];

const deliverables = [
  { icon: Layers, title: 'Személyre szabott platform-ajánlás', desc: 'Melyik webshop rendszer illik hozzád - és miért.' },
  { icon: ShoppingCart, title: 'Kiinduló látványterv vázlat', desc: 'Vizuális irány, elrendezési logika, stílusvilág.' },
  { icon: Package, title: 'Javasolt termékstruktúra', desc: 'Kategóriák, variációk, termékoldal felépítés.' },
  { icon: CreditCard, title: 'Részletes árajánlat', desc: 'Pontosan mi van benne, mennyibe kerül, mikor készül el.' },
  { icon: Truck, title: 'Fizetési és szállítási konfiguráció terv', desc: 'Milyen módok kellenek, hogyan érdemes beállítani.' },
  { icon: BarChart2, title: 'Első szakmai visszajelzés', desc: 'Mire fókuszálj most, mi az, ami ráér a következő fázisra.' },
];

const audience = [
  'Induló vállalkozóként most szeretnél webshopot indítani, és nem tudod hol kezd.',
  'Kézműves, kreatív vagy termékes vállalkozó, aki online is el akar adni.',
  'Helyi üzleted van, és online is elérhetővé szeretnéd tenni a termékeidet.',
  'Meglévő webshopod van, de elavult, lassú vagy nem hozza az eredményt.',
  'Korábban rosszul sikerült a webshop projekt, és most okosabban akarsz nekivágni.',
  'Digitális termékeket (PDF, kurzus, sablon) szeretnél értékesíteni online.',
];

const steps = [
  { num: '1', title: 'Kitöltöd a kérdőívet', desc: 'Kb. 10 perc, nem technikai - a vállalkozásodról, a termékeidről és az elvárásaidról szól.', color: '#7C3AED' },
  { num: '2', title: 'Megmutatod az inspirációkat', desc: 'Küldj 3 webshopot, ami tetszik neked - ezek alapján értjük meg a vizuális ízlésedet.', color: '#F97316' },
  { num: '3', title: 'Mi 2 napon belül elkészítünk mindent', desc: 'Árajánlat, látványterv, platform-ajánlás, terméstruktúra - minden egy csomagban.', color: '#0EA5E9' },
  { num: '4', title: 'Döntesz', desc: 'Ha tetszik az irány - elindítjuk a projektet. Ha kérdésed van - egyeztetünk. Nincs kötelezettség.', color: '#22C55E' },
];

const faqs = [
  {
    q: 'Mennyibe kerül az árajánlat és a látványterv?',
    a: 'A kérdőív kitöltése és az árajánlat + kiinduló látványterv elkészítése ingyenes. Nincs előzetes kötelezettség, nincs rejtett díj.',
  },
  {
    q: 'Melyik webshop rendszert ajánljátok?',
    a: 'Nem "mindenkinek ugyanazt" - hanem a te helyzetedre szabott ajánlást adunk. Jellemzően UNAS, Shoprenter vagy WooCommerce jön szóba, de az igényeid alapján döntjük el, melyik a legjobb.',
  },
  {
    q: 'Mennyi ideig tart a webshop elkészítése?',
    a: 'Egy átlagos webshop 3–6 hét alatt elkészül, az oldal méretétől és a termékek számától függően. A pontos ütemezés az árajánlatban szerepel.',
  },
  {
    q: 'Mennyibe kerül egy webshop?',
    a: 'Alap webshop már 200 000 Ft-tól elérhető. A pontos ár a termékkészlet méretétől, a funkciók körétől és a platformtól függ. Mindezt részletesen tartalmazza az árajánlat.',
  },
  {
    q: 'Mit kell előkészíteni a kérdőív előtt?',
    a: '3 inspiráló webshop linkje, egy rövid terméklista (vagy legalább a termékkör), és az elképzelések a szállítással/fizetéssel kapcsolatban. Kb. 5–10 perc előkészület.',
  },
  {
    q: 'Ha nincs még logóm és arculatom, akkor is indulhatok?',
    a: 'Igen. A látványterv vázlat ebben az esetben egy javasolt vizuális irányt mutat be - ezt akár a folyamat részeként is kialakítjuk.',
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-soft-border rounded-2xl overflow-hidden bg-white">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-sandstone transition-colors"
      >
        <span className="font-semibold text-graphite text-sm md:text-base pr-4">{q}</span>
        {open ? <ChevronUp className="w-5 h-5 text-pulse-orange shrink-0" /> : <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0" />}
      </button>
      {open && (
        <div className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-soft-border pt-4">
          {a}
        </div>
      )}
    </div>
  );
}

export default function WebshopLatvanyterv() {
  return (
    <div className="pb-20 md:pb-0">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="absolute inset-0 opacity-15">
          <img src={HERO_IMG} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 gradient-blob-purple opacity-30" style={{ top: '5%', left: '60%', width: '55%', height: '80%' }} />

        <div className="relative z-10 max-w-6xl mx-auto px-4 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 border"
                style={{ background: 'rgba(249,115,22,0.15)', borderColor: 'rgba(249,115,22,0.4)' }}>
                <ShoppingCart className="w-4 h-4 text-pulse-orange" />
                <span className="text-sm font-semibold text-pulse-orange">Webshop látványterves árajánlat</span>
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
                Tudd meg, milyen webshop illik a{' '}
                <span style={{ background: 'linear-gradient(90deg, #F97316, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  vállalkozásodhoz.
                </span>
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="text-lg text-white/70 mb-6 leading-relaxed">
                Tölts ki egy 10 perces webshop kérdőívet - 2 munkanapon belül kapsz egy személyre szabott árajánlatot, kiinduló látványtervet és platform-ajánlást. Ingyenesen, kötelezettség nélkül.
              </motion.p>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
                className="flex flex-wrap gap-2 mb-8">
                {['Ingyenes', 'Kötelezettség nélkül', '2 napon belül'].map(b => (
                  <div key={b} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold"
                    style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.85)' }}>
                    <CheckCircle className="w-3.5 h-3.5 text-green-400" />
                    {b}
                  </div>
                ))}
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="flex flex-wrap gap-3">
                <a href="#kerdoiv"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-black text-base transition-all hover:scale-105"
                  style={{ background: 'linear-gradient(135deg,#FF7A1A,#EA5C00)', boxShadow: '0 8px 32px rgba(255,122,26,0.45)' }}>
                  <ShoppingCart className="w-5 h-5" />
                  Kitöltöm a webshop kérdőívet
                </a>
                <a href="#hogyan-mukodik"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-xl text-white/80 font-semibold text-base transition-all hover:text-white border"
                  style={{ borderColor: 'rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.07)' }}>
                  <MessageCircle className="w-4 h-4" />
                  Előbb megnézem, hogyan működik
                </a>
              </motion.div>
            </div>

            {/* Right: Visual mockup cards */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}
              className="hidden lg:block relative">
              <div className="relative">
                {/* Main card */}
                <div className="rounded-3xl overflow-hidden shadow-2xl border" style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)' }}>
                  <div className="p-5">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-pulse-orange flex items-center justify-center">
                        <ShoppingCart className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-white font-bold text-sm">Az én Webshopom</span>
                      <span className="ml-auto text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-400 font-semibold">● Élő</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {[
                        { label: 'Mai rendelések', val: '12', icon: Package },
                        { label: 'Bevétel (ma)', val: '48 400 Ft', icon: BarChart2 },
                        { label: 'Kosárban', val: '3 termék', icon: ShoppingCart },
                        { label: 'Látogatók', val: '147', icon: Users },
                      ].map(({ label, val, icon: Icon }) => (
                        <div key={label} className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.08)' }}>
                          <Icon className="w-4 h-4 text-pulse-orange mb-1" />
                          <p className="text-white font-bold text-sm">{val}</p>
                          <p className="text-white/70 text-xs">{label}</p>
                        </div>
                      ))}
                    </div>
                    {/* Fake product row */}
                    <div className="space-y-2">
                      {['Terméked neve', 'Második terméked', 'Harmadik terméked'].map((p, i) => (
                        <div key={i} className="flex items-center gap-3 rounded-xl p-2.5" style={{ background: 'rgba(255,255,255,0.05)' }}>
                          <div className="w-10 h-10 rounded-lg shrink-0" style={{ background: `hsl(${i * 60 + 200}, 60%, 40%)` }} />
                          <div className="flex-1 min-w-0">
                            <p className="text-white text-xs font-medium truncate">{p}</p>
                            <p className="text-white/65 text-xs">{(i + 1) * 4900} Ft</p>
                          </div>
                          <span className="text-xs font-bold text-green-400">+{i + 3}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Floating mobile badge */}
                <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-pulse-orange" />
                  <div>
                    <p className="text-xs font-black text-graphite">Mobilon is tökéletes</p>
                    <p className="text-xs text-muted-foreground">Vásárlók 70%-a mobilon vásárol</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PROBLÉMA ── */}
      <SectionWrapper alt>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-100 mb-4">
              <span className="text-sm font-bold text-red-500">Ismerős?</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-3">
              Sokan szeretnének webshopot - de nem tudják, hogyan kezdjék el
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Nem azért, mert nem elég elszántak. Hanem mert túl sok a kérdőjel - és nem tudják, kire hallgassanak.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {problems.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                className="flex items-start gap-3 bg-white rounded-2xl border border-soft-border p-4 hover:shadow-md transition-all">
                <span className="text-2xl shrink-0">{p.emoji}</span>
                <p className="text-sm text-graphite/80 leading-relaxed">{p.text}</p>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: problems.length * 0.07 }}
              className="flex items-center justify-center bg-gradient-to-br from-pulse-orange/10 to-deep-purple/10 rounded-2xl border-2 border-dashed border-pulse-orange/30 p-4">
              <p className="text-center text-sm font-bold text-pulse-orange">
                Ha valamelyik ismerős - a látványterves árajánlat pontosan erre a helyzetre lett kitalálva.
              </p>
            </motion.div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── MEGOLDÁS ── */}
      <section className="py-14 px-4" style={{ background: 'linear-gradient(135deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.35)' }}>
            <Sparkles className="w-4 h-4 text-pulse-orange" />
            <span className="text-sm font-bold text-pulse-orange">A megoldás</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-4">
            10 perces webshop kérdőív - 2 napon belül teljes képet kapsz
          </h2>
          <p className="text-white/65 text-base max-w-2xl mx-auto mb-10 leading-relaxed">
            Nem technikai kérdések, nem bonyolult fogalmak. Csak a vállalkozásodról, a termékeidről és az elvárásaidról kérdezünk - és ebből 2 napon belül egy kész, személyre szabott webshop-ajánlatot rakunk össze.
          </p>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { emoji: '📋', title: '10 perces kérdőív', desc: 'Nem technikai - a vállalkozásodról, a termékeidről és az igényeidről szól.' },
              { emoji: '🎨', title: 'Kiinduló látványterv', desc: 'Vizuális irány, stílusvilág, elrendezési logika - kifejezetten a te webshopodra szabva.' },
              { emoji: '📊', title: 'Részletes árajánlat', desc: 'Pontosan mi van benne, mennyibe kerül, mikor készül el - semmi meglepetés.' },
            ].map((item, i) => (
              <div key={i} className="rounded-2xl p-5 text-left"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <div className="text-3xl mb-3">{item.emoji}</div>
                <p className="font-bold text-white mb-1">{item.title}</p>
                <p className="text-sm text-white/55 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MIT KELL ELŐKÉSZÍTENI ── */}
      <SectionWrapper>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-orange/60 mb-4">
              <Clock className="w-4 h-4 text-pulse-orange" />
              <span className="text-sm font-bold text-pulse-orange">5–10 perc előkészület</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-3">Mit kell előkészítened?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Nincs nagy feladat - három dologra lesz szükséged a kérdőív kitöltése előtt.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {prepItems.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl border border-soft-border p-6 hover:shadow-lg transition-all"
                style={{ borderTop: `4px solid ${item.color}` }}>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: `${item.color}18` }}>
                  <item.icon className="w-6 h-6" style={{ color: item.color }} />
                </div>
                <div className="w-7 h-7 rounded-full text-white font-black text-sm flex items-center justify-center mb-3"
                  style={{ background: item.color }}>
                  {i + 1}
                </div>
                <h3 className="font-bold text-graphite mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="mt-8 bg-deep-purple/5 rounded-2xl border border-deep-purple/10 p-5 text-center">
            <p className="text-sm text-graphite/70 leading-relaxed">
              💡 <strong>Tipp:</strong> Ha még nincs termékkészleted kész, elég egy rövid lista azzal, hogy miket szeretnél árulni - a pontos leírások később is elkészülhetnek.
            </p>
          </div>
        </div>
      </SectionWrapper>

      {/* ── MIT KAPSZ ── */}
      <SectionWrapper alt>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-orange/60 mb-4">
              <Sparkles className="w-4 h-4 text-pulse-orange" />
              <span className="text-sm font-bold text-pulse-orange">2 napon belül megérkezik</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-3">Mit kapsz 2 munkanapon belül?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Nem egy általános tájékoztató - hanem egy személyre szabott csomag, ami alapján okos döntést tudsz hozni.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {deliverables.map((d, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="flex items-start gap-4 bg-white rounded-2xl border border-soft-border p-5 hover:shadow-md hover:border-pulse-orange/20 transition-all">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pulse-orange/15 to-deep-purple/10 flex items-center justify-center shrink-0">
                  <d.icon className="w-5 h-5 text-pulse-orange" />
                </div>
                <div>
                  <h3 className="font-bold text-graphite text-sm mb-1">{d.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{d.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ── KINEK AJÁNLOTT ── */}
      <SectionWrapper>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-orange/60 mb-4">
              <Users className="w-4 h-4 text-pulse-orange" />
              <span className="text-sm font-bold text-pulse-orange">Neked való?</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-3">Kinek ajánlott?</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {audience.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="flex items-start gap-3 bg-white rounded-2xl border border-soft-border p-4 hover:border-pulse-orange/30 hover:shadow-md transition-all">
                <div className="w-7 h-7 rounded-full bg-light-orange flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle className="w-4 h-4 text-pulse-orange" />
                </div>
                <span className="text-graphite font-medium leading-relaxed text-sm">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ── HOGYAN MŰKÖDIK ── */}
      <section id="hogyan-mukodik" className="py-16 px-4" style={{ background: 'linear-gradient(135deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
              style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.35)' }}>
              <Star className="w-4 h-4 text-pulse-orange" />
              <span className="text-sm font-bold text-pulse-orange">A folyamat</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Hogyan működik?</h2>
            <p className="text-white/60 max-w-xl mx-auto">Négy egyszerű lépés - és végre tisztán látod, milyen webshop kell neked, és mennyibe kerül.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="relative rounded-2xl p-5"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <span className="text-5xl font-black absolute top-3 right-4 opacity-10 text-white">{s.num}</span>
                <div className="w-10 h-10 rounded-xl text-white font-black text-lg flex items-center justify-center mb-4 relative z-10"
                  style={{ background: s.color }}>
                  {s.num}
                </div>
                <h3 className="font-bold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-white/55 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a href="#kerdoiv"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-black text-base transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 8px 28px rgba(255,122,26,0.4)' }}>
              <ShoppingCart className="w-5 h-5" />
              Kitöltöm a kérdőívet most
            </a>
          </div>
        </div>
      </section>

      {/* ── GYIK ── */}
      <SectionWrapper>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-3">Gyakori kérdések</h2>
            <p className="text-muted-foreground">Ha valami nem volt egyértelmű - itt a válasz.</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ── KAPCSOLATFELVÉTELI ŰR LAP ── */}
      <SectionWrapper alt id="kerdoiv">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-orange/60 mb-4">
              <ShoppingCart className="w-4 h-4 text-pulse-orange" />
              <span className="text-sm font-bold text-pulse-orange">Kérd az árajánlatot</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-2">Kitöltöm a webshop kérdőívet</h2>
            <p className="text-muted-foreground text-sm">Küldj üzenetet az alábbi formban, és 2 munkanapon belül visszajelzünk az árajánlattal és a látványtervvel.</p>
          </div>
          <ContactForm
            defaultInterest="Webshop készítés"
            title="Webshop látványterves árajánlatkérés"
            formType="Webshop látványterves árajánlat"
            serviceName="Webshop látványterves árajánlat"
          />
        </div>
      </SectionWrapper>

      {/* ── ZÁRÓ CTA ── */}
      <section className="py-16 md:py-24 px-4" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.3)' }}>
            <Sparkles className="w-4 h-4 text-pulse-orange" />
            <span className="text-sm font-bold text-pulse-orange">Készen állsz?</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-3">
            Tudd meg 2 napon belül, milyen webshop illik hozzád
          </h2>
          <p className="text-white/60 mb-8 leading-relaxed">
            Ingyenes, személyre szabott. Nincs előzetes kötelezettség - csak egy tiszta kép arról, merre érdemes elindulni.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#kerdoiv"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-black text-base transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 8px 32px rgba(255,122,26,0.4)' }}>
              <ShoppingCart className="w-5 h-5" />
              Kitöltöm a webshop kérdőívet
            </a>
            <Link to="/konzultacio"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl font-semibold text-white/80 hover:text-white transition-all border"
              style={{ borderColor: 'rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.07)' }}>
              <MessageCircle className="w-4 h-4" />
              Inkább konzultációt kérek
            </Link>
          </div>
        </div>
      </section>

      {/* ── MOBILE STICKY CTA ── */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden shadow-2xl"
        style={{ background: 'linear-gradient(135deg, #0D0517, #1E0D35)' }}>
        <div className="px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-white/70 text-xs">Webshop látványterv</p>
            <p className="text-pulse-orange font-black text-sm">Ingyenes, 2 napon belül</p>
          </div>
          <a href="#kerdoiv"
            className="shrink-0 px-5 py-2.5 rounded-xl text-white font-black text-sm"
            style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 4px 16px rgba(255,122,26,0.4)' }}>
            Kitöltöm →
          </a>
        </div>
      </div>

    </div>
  );
}