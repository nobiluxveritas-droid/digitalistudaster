import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ShoppingCart, CheckCircle, ArrowRight, MessageCircle, Sparkles, Clock, Users,
  ChevronDown, ChevronUp, Star, Zap, X, TrendingUp, ExternalLink, Package
} from 'lucide-react';
import SectionWrapper from '../components/shared/SectionWrapper';

const REFS = [
  { name: 'BudapestVirágküldés24', url: 'https://www.budapestviragkuldes24.hu', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/810be64d9_Kepernyofoto2026-06-12-31020.png' },
  { name: 'PaGaDesign', url: 'https://www.pagadesign.hu', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/084c21b6d_Kepernyofoto2026-06-12-31131.png' },
  { name: 'H-T', url: 'https://www.h-t.hu', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/7c85d3fd8_Kepernyofoto2026-06-12-31226.png' },
  { name: '7S Hair', url: 'https://www.7shair.com', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/aa4e5959f_Kepernyofoto2026-06-12-31333.png' },
  { name: 'HomokképShop', url: 'https://homokkepshop.hu', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/f455c53b7_Kepernyofoto2026-06-12-31408.png' },
  { name: 'higiM.hu', url: 'https://www.higim.hu', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/9fd1fe8fa_Kepernyofoto2026-06-12-31447.png' },
];

const problems = [
  { emoji: '📦', text: 'Eladnál online, de nem tudod, melyik webshop rendszert válaszd.' },
  { emoji: '🛒', text: 'Van webshopod, de kevés a rendelés - nem tudod miért.' },
  { emoji: '📱', text: 'A webshopod mobilon szétesik, lassú, vagy átláthatatlan.' },
  { emoji: '💸', text: 'Korábban már volt egy webshop-projekt - sok pénz, kevés eredmény.' },
  { emoji: '🤷', text: 'Nem tudod, hogyan strukturáld a termékkategóriákat, árakat, variációkat.' },
  { emoji: '😤', text: 'Napokat töltöttél beállítással, de a végeredmény nem mutat profin.' },
];

const deliverables = [
  { icon: '🎨', title: 'Kiinduló látványterv vázlat', desc: 'Vizuális irány, stílusvilág, főoldal elrendezés - a te termékkörödre és arculatodra szabva.' },
  { icon: '📊', title: 'Részletes árajánlat', desc: 'Pontosan mi van benne, mennyibe kerül, mikor készül el. Semmi meglepetés.' },
  { icon: '🛒', title: 'Platform-ajánlás', desc: 'UNAS, Shoprenter, WooCommerce - melyik illik a te helyzetedre, és miért.' },
  { icon: '📦', title: 'Javasolt termékstruktúra', desc: 'Kategóriák, variációk, termékoldal-felépítés - értékesítési logikával.' },
  { icon: '💳', title: 'Fizetési és szállítási terv', desc: 'Milyen módok kellenek, hogyan érdemes beállítani - a te piacodra szabva.' },
  { icon: '💬', title: 'Szakmai visszajelzés', desc: 'Mi az, amire most fókuszálj - és mi az, ami ráér a következő fázisra.' },
];

const forWho = [
  'Induló vállalkozóként most szeretnél webshopot, és nem tudod, hol kezdd.',
  'Kézműves, kreatív, termékes vállalkozó, aki online is el akar adni.',
  'Helyi üzleted van, és online is elérhetővé szeretnéd tenni a termékeidet.',
  'Meglévő webshopod elavult, lassú vagy nem hoz rendeléseket.',
  'Már volt egy rossz webshop-projekt, és most okosabban akarsz nekivágni.',
  'Digitális termékeket (PDF, kurzus, sablon) szeretnél értékesíteni.',
];

const notForWho = [
  'Ha teljesen egyedi fejlesztésű rendszert keresel 2–3 hetes határidővel - erre mi nem vállalkozunk.',
  'Ha nem szeretnél befektetni a webshopba - az olcsó megoldások általában drágán jönnek vissza.',
  'Ha nincs még terméked - előbb érdemes a termékstratégiát tisztázni.',
];

const steps = [
  { num: '1', title: 'Kitöltöd az űrlapot', desc: 'Pár kérdés a termékeidről, a céljaidról és az elképzeléseidről.', color: '#7C3AED' },
  { num: '2', title: 'Átnézem az igényeidet', desc: 'Megnézem a termékkört, az inspirációkat, a piaci helyzetet.', color: '#F97316' },
  { num: '3', title: 'Elkészül az első látványterv', desc: '72 órán belül: vizuális irány, platform-javaslat, terméstruktúra.', color: '#0EA5E9' },
  { num: '4', title: 'Kapsz pontos ajánlatot', desc: 'Árajánlat, határidő, pontosan mi van benne - átláthatóan.', color: '#22C55E' },
  { num: '5', title: 'Döntesz, kötelezettség nélkül', desc: 'Ha tetszik az irány, elindítjuk. Ha nem, nem fizetsz semmit.', color: '#a855f7' },
];

const faqs = [
  { q: 'Mennyibe kerül a látványterv és az árajánlat?', a: 'Az árajánlat és a kiinduló látványterv elkészítése ingyenes. Nincs előzetes kötelezettség, nincs rejtett díj.' },
  { q: 'Melyik webshop rendszert ajánljátok?', a: 'Nem "mindenkinek ugyanazt" - hanem a te helyzetedre szabott ajánlást adunk. UNAS, Shoprenter vagy WooCommerce jön szóba leggyakrabban, de az igényeid alapján döntjük el, melyik a legjobb.' },
  { q: 'Mennyi ideig tart elkészíteni a webshopot?', a: 'Egy átlagos webshop 3–6 hét alatt elkészül. A pontos ütemezés az árajánlatban szerepel.' },
  { q: 'Mennyibe kerül egy AI-alapú webshop?', a: 'Már 399.000 Ft-tól elérhető. A pontos ár a termékkészlet méretétől, a funkciók körétől és a platformtól függ.' },
  { q: 'Ha nincs logóm, akkor is indulhatok?', a: 'Igen. A látványterv ilyenkor egy javasolt vizuális irányt mutat - ezt a projekt részeként is kialakítjuk.' },
  { q: 'Hogyan működik az AI-alapú tervezés webshopnál?', a: 'Az AI segít a termékkategória-struktúra optimalizálásában, a szövegtartalom előkészítésében és a vizuális vázlatkészítésben. A végeredményt azonban mindig ember ellenőrzi.' },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-soft-border rounded-2xl overflow-hidden bg-white">
      <button onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-sandstone transition-colors">
        <span className="font-semibold text-graphite text-sm md:text-base pr-4">{q}</span>
        {open ? <ChevronUp className="w-5 h-5 text-pulse-orange shrink-0" /> : <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0" />}
      </button>
      {open && <div className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-soft-border pt-4">{a}</div>}
    </div>
  );
}

export default function AIWebshopLanding() {
  return (
    <div className="pb-20 md:pb-0">

      {/* HERO */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1A0D40 60%, #0F1E35 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #F97316 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-15"
            style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 border"
                style={{ background: 'rgba(249,115,22,0.15)', borderColor: 'rgba(249,115,22,0.4)' }}>
                <Zap className="w-4 h-4 text-pulse-orange" />
                <span className="text-sm font-semibold text-pulse-orange">AI-alapú webshop készítés</span>
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
                Működő webshop, ami{' '}
                <span style={{ background: 'linear-gradient(90deg, #F97316, #22C55E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  tényleg elad.
                </span>
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="text-lg text-white/70 mb-4 leading-relaxed">
                Töltsd ki az űrlapot, és 72 órán belül kapsz egy személyre szabott látványtervet és árajánlatot. AI-alapú tervezési előkészítéssel, szakértői kivitelezéssel. Már <strong className="text-white">399.000 Ft-tól.</strong>
              </motion.p>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
                className="flex flex-wrap gap-2 mb-8">
                {['72 óra alatt', 'Ingyenes vázlat', 'Kötelezettség nélkül', 'Platform-ajánlással'].map(b => (
                  <div key={b} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold"
                    style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.85)' }}>
                    <CheckCircle className="w-3.5 h-3.5 text-green-400" />
                    {b}
                  </div>
                ))}
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="flex flex-wrap gap-3">
                <a href="#urlap"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-black text-base transition-all hover:scale-105"
                  style={{ background: 'linear-gradient(135deg,#FF7A1A,#EA5C00)', boxShadow: '0 8px 32px rgba(255,122,26,0.45)' }}>
                  <ShoppingCart className="w-5 h-5" />
                  Kérem az árajánlatot
                </a>
                <a href="#folyamat"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-xl text-white/80 font-semibold text-base transition-all hover:text-white border"
                  style={{ borderColor: 'rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.07)' }}>
                  <MessageCircle className="w-4 h-4" />
                  Megnézem, hogyan működik
                </a>
              </motion.div>
            </div>

            {/* Hero visual */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}
              className="hidden lg:block">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                <div className="flex items-center gap-1.5 px-4 py-3" style={{ background: 'rgba(20,10,40,0.98)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <div className="w-3 h-3 rounded-full bg-red-400/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400/70" />
                  <div className="w-3 h-3 rounded-full bg-green-400/70" />
                  <div className="flex-1 mx-3 bg-white/12 rounded px-3 py-1 text-xs text-white/65 font-mono">te-webshopod.hu</div>
                </div>
                <div className="p-5" style={{ background: 'rgba(255,255,255,0.04)' }}>
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {[
                      { label: 'Mai rendelések', val: '14' },
                      { label: 'Bevétel (ma)', val: '67 300 Ft' },
                      { label: 'Kosárban', val: '5 termék' },
                      { label: 'Látogatók', val: '203' },
                    ].map((s, i) => (
                      <div key={i} className="rounded-xl p-3" style={{ background: 'rgba(255,255,255,0.08)' }}>
                        <p className="text-white font-bold text-sm">{s.val}</p>
                        <p className="text-white/70 text-xs">{s.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    {['Terméked #1', 'Terméked #2', 'Terméked #3'].map((p, i) => (
                      <div key={i} className="flex items-center gap-3 rounded-xl p-2.5" style={{ background: 'rgba(255,255,255,0.05)' }}>
                        <div className="w-10 h-10 rounded-lg shrink-0" style={{ background: `hsl(${i * 50 + 30}, 70%, 45%)` }} />
                        <div className="flex-1">
                          <p className="text-white text-xs font-medium">{p}</p>
                          <p className="text-white/65 text-xs">{(i + 1) * 7900} Ft</p>
                        </div>
                        <span className="text-xs font-bold text-green-400">+{i + 2}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl px-4 py-3">
                  <p className="text-xs font-black text-graphite flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-pulse-orange" /> 72 óra alatt
                  </p>
                  <p className="text-xs text-muted-foreground">látványterv + árajánlat</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PROBLÉMA */}
      <SectionWrapper alt>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-100 mb-4">
              <span className="text-sm font-bold text-red-500">Ismerős valamelyik?</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-3">Mitől nem hoz elég rendelést egy rossz webshop?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">A termék jó lehet. Az ár is versenyképes. De ha a webshop nem vezeti végig a vásárlót - az ügyfél elmegy, mielőtt rendelt volna.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {problems.map((p, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="flex items-start gap-3 bg-white rounded-2xl border border-soft-border p-4 hover:shadow-md transition-all">
                <span className="text-2xl shrink-0">{p.emoji}</span>
                <p className="text-sm text-graphite/80 leading-relaxed">{p.text}</p>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="flex items-center justify-center bg-gradient-to-br from-pulse-orange/10 to-deep-purple/10 rounded-2xl border-2 border-dashed border-pulse-orange/30 p-4">
              <p className="text-center text-sm font-bold text-pulse-orange">Ha valamelyik ismerős - 72 órán belül látványtervet és megoldást kapsz.</p>
            </motion.div>
          </div>
        </div>
      </SectionWrapper>

      {/* MEGOLDÁS */}
      <section className="py-14 px-4" style={{ background: 'linear-gradient(135deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.35)' }}>
            <Sparkles className="w-4 h-4 text-pulse-orange" />
            <span className="text-sm font-bold text-pulse-orange">A megoldás</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-4">AI-alapú webshop tervezés - emberi figyelemmel, 72 óra alatt</h2>
          <p className="text-white/65 text-base max-w-2xl mx-auto mb-10 leading-relaxed">
            Az AI gyorsítja a tervezést, a platform-kiválasztást, a termékkategória-optimalizálást. Az eredmény: egy átgondolt, értékesítésre optimalizált webshop - a te piacodra és termékkörödre szabva.
          </p>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { emoji: '📋', title: 'Elmondod az igényeidet', desc: 'Termékek, piac, elképzelések - pár kérdés, nem technikai kérdőív.' },
              { emoji: '🤖', title: 'AI + szakértő tervez', desc: 'Platform-javaslat, struktúra, vizuális irány - személyre szabva.' },
              { emoji: '⚡', title: '72 óra alatt megkapod', desc: 'Látványterv, árajánlat, terméstruktúra - egy csomagban.' },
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

      {/* MIT KAPSZ */}
      <SectionWrapper>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-light-orange/60 mb-4">
              <Sparkles className="w-4 h-4 text-pulse-orange" />
              <span className="text-sm font-bold text-pulse-orange">72 órán belül megérkezik</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-3">Mit kapsz pontosan?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Nem egy általános tájékoztató - hanem egy személyre szabott csomag, ami alapján okos döntést tudsz hozni.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {deliverables.map((d, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="flex items-start gap-4 bg-white rounded-2xl border border-soft-border p-5 hover:shadow-md hover:border-pulse-orange/20 transition-all">
                <span className="text-2xl shrink-0">{d.icon}</span>
                <div>
                  <h3 className="font-bold text-graphite text-sm mb-1">{d.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{d.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* KINEK AJÁNLOTT */}
      <SectionWrapper alt>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-green-50 border border-green-100 mb-5">
              <CheckCircle className="w-4 h-4 text-green-600" />
              <span className="text-sm font-bold text-green-700">Kinek ajánlott</span>
            </div>
            <div className="space-y-3">
              {forWho.map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-white rounded-xl border border-soft-border p-3">
                  <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-graphite leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-100 mb-5">
              <X className="w-4 h-4 text-red-500" />
              <span className="text-sm font-bold text-red-600">Kinek nem ajánlott</span>
            </div>
            <div className="space-y-3">
              {notForWho.map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-white rounded-xl border border-red-100 p-3">
                  <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-graphite leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* REFERENCIÁK */}
      <section className="py-14 px-4" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Webshopok, amiket mi építettünk</h2>
            <p className="text-white/55">Valódi vállalkozások, valódi eredmények.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {REFS.map((r, i) => (
              <motion.a key={i} href={r.url} target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -3 }} transition={{ duration: 0.2 }}
                className="group rounded-2xl overflow-hidden cursor-pointer"
                style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="flex items-center gap-1.5 px-3 py-2" style={{ background: 'rgba(10,5,20,0.95)' }}>
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
                </div>
                <div className="relative h-32 overflow-hidden">
                  <img src={r.img} alt={r.name} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: 'rgba(0,0,0,0.5)' }}>
                    <ExternalLink className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="px-3 py-2" style={{ background: 'rgba(20,10,40,0.97)' }}>
                  <p className="text-xs font-bold text-white">{r.name}</p>
                </div>
              </motion.a>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/referenciak" className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors">
              Összes referencia megtekintése <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* AJÁNDÉK TANFOLYAM */}
      <SectionWrapper>
        <div className="max-w-3xl mx-auto">
          <div className="rounded-3xl overflow-hidden border-2 border-pulse-orange/30"
            style={{ background: 'linear-gradient(135deg, #FFF7F0, #FFF9F3)' }}>
            <div className="px-8 py-6 border-b border-pulse-orange/15 flex items-center gap-3">
              <span className="text-3xl">🎁</span>
              <div>
                <p className="font-black text-graphite text-lg">Ajándék tanfolyam minden megrendelőnek</p>
                <p className="text-sm text-muted-foreground">20.000 Ft értékben - automatikusan jár</p>
              </div>
            </div>
            <div className="px-8 py-6">
              <p className="text-graphite leading-relaxed mb-4">
                Minden webshop-megrendelő kap egy <strong>20.000 Ft értékű ajándék tanfolyamot</strong> a Digitális TudásTér kínálatából. Tanulj webshop-kezelést, Google-t, AI-t vagy Canvát - azt, ami a legjobban segíti a mindennapjaidat.
              </p>
              <div className="flex flex-wrap gap-2">
                {['UNAS admin', 'Shoprenter admin', 'Google alkalmazások', 'AI a munkában', 'Canva dizájn'].map(t => (
                  <span key={t} className="text-xs font-semibold px-3 py-1.5 rounded-full text-white"
                    style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)' }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* FOLYAMAT */}
      <section id="folyamat" className="py-16 px-4" style={{ background: 'linear-gradient(135deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
              style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.35)' }}>
              <Star className="w-4 h-4 text-pulse-orange" />
              <span className="text-sm font-bold text-pulse-orange">A folyamat</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white mb-3">5 lépés - és végre tisztán látod, merre érdemes elindulni</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {steps.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="relative rounded-2xl p-5"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <span className="text-5xl font-black absolute top-3 right-4 opacity-10 text-white">{s.num}</span>
                <div className="w-9 h-9 rounded-xl text-white font-black text-base flex items-center justify-center mb-3"
                  style={{ background: s.color }}>{s.num}</div>
                <h3 className="font-bold text-white text-sm mb-1.5">{s.title}</h3>
                <p className="text-xs text-white/70 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <a href="#urlap"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-black text-base transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 8px 28px rgba(255,122,26,0.4)' }}>
              Kérem az árajánlatot <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* GYIK */}
      <SectionWrapper>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-3">Gyakori kérdések</h2>
            <p className="text-muted-foreground">Ha valami nem volt egyértelmű - itt a válasz.</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} />)}
          </div>
        </div>
      </SectionWrapper>

      {/* CTA – KÉRDŐÍV */}
      <SectionWrapper id="urlap">
        <div className="max-w-2xl mx-auto">
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <div className="relative px-8 py-12 text-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #0D0517 0%, #1A0D40 45%, #0F1E35 100%)' }}>
              <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-30 pointer-events-none"
                style={{ background: 'radial-gradient(circle, #FF7A1A 0%, transparent 70%)', transform: 'translate(30%, -30%)', filter: 'blur(50px)' }} />
              <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-20 pointer-events-none"
                style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', transform: 'translate(-30%, 30%)', filter: 'blur(50px)' }} />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
                  style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.4)' }}>
                  <Clock className="w-4 h-4 text-pulse-orange" />
                  <span className="text-sm font-bold text-pulse-orange">72 óra alatt válaszolok</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Kérem az árajánlatot</h2>
                <p className="text-white/65 mb-8 leading-relaxed">
                  Töltsd ki a részletes webshop-kérdőívet - 72 órán belül visszajelzünk személyre szabott látványtervvel és árajánlattal. Kötelezettség nélkül.
                </p>
                <Link to="/webshop-kerdoiv"
                  className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl text-white font-black text-lg transition-all hover:scale-105 hover:brightness-110 shadow-2xl"
                  style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 12px 40px rgba(255,122,26,0.5)' }}>
                  <ShoppingCart className="w-6 h-6" />
                  Kitöltöm a webshop-kérdőívet
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <p className="text-xs text-white/65 mt-4">Ingyenes · Kötelezettség nélkül · 72 óra alatt válaszolunk</p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ZÁRÓ CTA */}
      <section className="py-16 md:py-24 px-4" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.3)' }}>
            <TrendingUp className="w-4 h-4 text-pulse-orange" />
            <span className="text-sm font-bold text-pulse-orange">Már 399.000 Ft-tól</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Kapj webshop látványtervet 72 órán belül - kötelezettség nélkül</h2>
          <p className="text-white/60 mb-8 leading-relaxed">Az árajánlat ingyenes. Ha tetszik az irány - elindítjuk. Ha nem - nem fizetsz semmit.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/webshop-kerdoiv"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-black text-base transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 8px 32px rgba(255,122,26,0.4)' }}>
              <ShoppingCart className="w-5 h-5" /> Kérem az árajánlatot
            </Link>
            <Link to="/konzultacio"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl font-semibold text-white/80 hover:text-white transition-all border"
              style={{ borderColor: 'rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.07)' }}>
              <MessageCircle className="w-4 h-4" /> Inkább konzultációt kérek
            </Link>
          </div>
        </div>
      </section>

      {/* STICKY MOBILE CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden shadow-2xl"
        style={{ background: 'linear-gradient(135deg, #0D0517, #1E0D35)' }}>
        <div className="px-4 py-3 flex items-center justify-between gap-3">
          <div>
            <p className="text-white/70 text-xs">AI webshop</p>
            <p className="text-pulse-orange font-black text-sm">399.000 Ft-tól · 72 óra</p>
          </div>
          <Link to="/webshop-kerdoiv"
            className="shrink-0 px-5 py-2.5 rounded-xl text-white font-black text-sm"
            style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 4px 16px rgba(255,122,26,0.4)' }}>
            Árajánlatot kérek →
          </Link>
        </div>
      </div>
    </div>
  );
}