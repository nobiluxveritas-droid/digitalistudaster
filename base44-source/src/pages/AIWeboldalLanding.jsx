import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Globe, CheckCircle, ArrowRight, MessageCircle, Sparkles, Clock, Users,
  ChevronDown, ChevronUp, Star, Zap, X, TrendingUp, ExternalLink
} from 'lucide-react';
import SectionWrapper from '../components/shared/SectionWrapper';

const REFS = [
  { name: 'BudapestVirágküldés24', url: 'https://www.budapestviragkuldes24.hu', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/810be64d9_Kepernyofoto2026-06-12-31020.png', color: '#e91e8c' },
  { name: 'PaGaDesign', url: 'https://www.pagadesign.hu', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/084c21b6d_Kepernyofoto2026-06-12-31131.png', color: '#b45fc1' },
  { name: 'R.A.I.', url: 'https://www.rai.hu', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/2950077fa_Kepernyofoto2026-06-12-31155.png', color: '#1565C0' },
  { name: 'H-T', url: 'https://www.h-t.hu', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/7c85d3fd8_Kepernyofoto2026-06-12-31226.png', color: '#E65100' },
  { name: '7S Hair', url: 'https://www.7shair.com', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/aa4e5959f_Kepernyofoto2026-06-12-31333.png', color: '#B8860B' },
  { name: 'HomokképShop', url: 'https://homokkepshop.hu', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/f455c53b7_Kepernyofoto2026-06-12-31408.png', color: '#2196F3' },
];

const problems = [
  { emoji: '👻', text: 'Nincs weboldalad - vagy van, de jobb lenne, ha nem lenne.' },
  { emoji: '📉', text: 'A weboldalad nem hoz érdeklődőt, pedig évek óta ott van.' },
  { emoji: '📱', text: 'Mobilon széteső, lassú, régi - az ügyfeleid azonnal továbblépnek.' },
  { emoji: '😤', text: 'Már volt egy "olcsó" weboldal projekt - és nem lett belőle semmi használható.' },
  { emoji: '💸', text: 'Nem tudod, mennyibe kerüljön, kire bízzad, és mi az, ami tényleg kell.' },
  { emoji: '🤷', text: 'Számodra látszólag mindenki tud weboldalt csinálni - de az eredmény mégis mindig vegyes.' },
];

const deliverables = [
  { icon: '🎨', title: 'Személyre szabott látványterv vázlat', desc: 'Vizuális irány, stílusvilág, elrendezési logika - a te vállalkozásodra szabva, nem sablonból.' },
  { icon: '📊', title: 'Részletes árajánlat', desc: 'Pontosan mi van benne, mennyibe kerül, mikor készül el. Semmi meglepetés utólag.' },
  { icon: '🗺️', title: 'Javasolt oldalstruktúra', desc: 'Milyen oldalak, menüpontok, szekciók kellenek a konverzióhoz - marketing szemlélettel.' },
  { icon: '📱', title: 'Mobil-first szemlélet', desc: 'Az ügyfeleid 70%-a mobilon néz - ezt az elvet tervezés közben is érvényesítjük.' },
  { icon: '🤖', title: 'AI-alapú tervezési előkészítés', desc: 'Az AI-t arra használjuk, amire való: gyorsabb vázlatkészítés, jobb döntési alap neked.' },
  { icon: '💬', title: 'Első szakmai visszajelzés', desc: 'Mire fókuszálj most, mi az, ami ráér - őszinte, gyakorlatias vélemény.' },
];

const forWho = [
  'Induló vállalkozóként most szeretnél profi online jelenlétet, de nem tudod, hol kezdd.',
  'Meglévő, elavult weboldalad van, ami nem hoz eredményt.',
  'Coach, tanácsadó, terapeuta, oktató vagy - és nem reprezentálja az oldalad azt, aki valójában vagy.',
  'Helyi vállalkozóként több érdeklődőt szeretnél online is.',
  'Korábbi rossz weboldal-élményed volt, és most okosabban akarsz nekivágni.',
  'Tudod, hogy kell egy jó weboldal, de eddig mindig halasztottad.',
];

const notForWho = [
  'Ha már pontosan tudod, mit akarsz, és csak kivitelezőt keresel - mi tervezéssel és stratégiával is segítünk.',
  'Ha "csak egy egyszerű oldal kell" - de utólag mindig kiderül, hogy azért kell néhány extra funkció is.',
  'Ha nem vagy hajlandó befektetni a látható online jelenlétbe - sajnos csodát mi sem teszünk.',
];

const steps = [
  { num: '1', title: 'Kitöltöd az űrlapot', desc: 'Pár perc, nem technikai - a vállalkozásodról és az igényeidről szól.', color: '#7C3AED' },
  { num: '2', title: 'Átnézem az igényeidet', desc: 'Megnézem a weboldalaidat, az inspirációidat, a céljaidat.', color: '#F97316' },
  { num: '3', title: 'Elkészül az első látványterv', desc: '48 órán belül kapsz egy vizuális irányt és javasolt struktúrát.', color: '#0EA5E9' },
  { num: '4', title: 'Kapsz pontos ajánlatot', desc: 'Árajánlat, határidő, pontosan mi van benne - átláthatóan.', color: '#22C55E' },
  { num: '5', title: 'Döntesz, kötelezettség nélkül', desc: 'Ha tetszik az irány, elindítjuk. Ha nem, nem fizetsz semmit.', color: '#a855f7' },
];

const faqs = [
  { q: 'Mennyibe kerül a látványterv és az árajánlat?', a: 'Az árajánlat és a kiinduló látványterv elkészítése ingyenes. Nincs előzetes kötelezettség.' },
  { q: 'Pontosan mi a "látványterv"?', a: 'Nem egy végleges design, hanem egy vizuális vázlat: stílusvilág, szín, elrendezés, szekció-struktúra. Megmutatja az irányt, mielőtt bármibe belefognánk.' },
  { q: 'Mennyi ideig tart elkészíteni a weboldalt?', a: 'Egy átlagos üzleti weboldal 2–4 hét alatt elkészül. A pontos határidő az ajánlatban szerepel.' },
  { q: 'Mennyibe kerül egy AI-alapú weboldal?', a: 'Már 249.000 Ft-tól elérhető. A pontos ár az oldal méretétől, funkcióitól és az arculat szintjétől függ. Mindezt részletesen tartalmazza az árajánlat.' },
  { q: 'Kell-e domain és tárhely? Azt is intézitek?', a: 'Igen, segítünk a domain és tárhely kérdésben is - beállítástól kezdve. Ezeket általában a projekt részeként rendezzük.' },
  { q: 'Mi az az "AI-alapú tervezés"?', a: 'Az AI-t arra használjuk, amire való: gyorsabb vázlatkészítés, tartalom-előkészítés, jobb döntési alap. A végeredményt azonban mindig ember tervezi és ellenőrzi.' },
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

export default function AIWeboldalLanding() {
  return (
    <div className="pb-20 md:pb-0">

      {/* HERO */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #2D0D5C 60%, #1E0D35 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-15"
            style={{ background: 'radial-gradient(circle, #F97316 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 border"
                style={{ background: 'rgba(124,58,237,0.2)', borderColor: 'rgba(124,58,237,0.5)' }}>
                <Zap className="w-4 h-4 text-purple-300" />
                <span className="text-sm font-semibold text-purple-300">AI-alapú weboldal készítés</span>
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
                Kapj látványtervet és árajánlatot{' '}
                <span style={{ background: 'linear-gradient(90deg, #F97316, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  48 órán belül.
                </span>
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="text-lg text-white/70 mb-4 leading-relaxed">
                Töltsd ki az űrlapot, és 48 órán belül kapsz egy személyre szabott látványtervet és árajánlatot. AI-alapú tervezési előkészítéssel, szakértői szemlélettel. Már <strong className="text-white">249.000 Ft-tól.</strong>
              </motion.p>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
                className="flex flex-wrap gap-2 mb-8">
                {['48 óra alatt', 'Ingyenes vázlat', 'Kötelezettség nélkül', 'AI + emberi tudás'].map(b => (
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
                  <Globe className="w-5 h-5" />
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
              className="hidden lg:block relative">
              <div className="absolute -top-6 -right-6 w-48 h-48 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)' }} />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl"
                style={{ border: '2px solid rgba(255,255,255,0.1)' }}>
                <img src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80" alt="AI-alapú weboldal készítés"
                  className="w-full h-[400px] object-cover" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(13,5,23,0.5) 100%)' }} />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl px-4 py-3">
                <p className="text-xs font-black text-graphite flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-pulse-orange" /> 48 óra alatt
                </p>
                <p className="text-xs text-muted-foreground">látványterv + árajánlat</p>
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
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-3">Mitől nem hoz eredményt egy rossz weboldal?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Nem a rossz terméktől. Nem a rossz ártól. Hanem attól, hogy az első benyomás elveszíti az ügyfelet - mielőtt még esélyed lenne megszólalni.</p>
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
              <p className="text-center text-sm font-bold text-pulse-orange">Ha valamelyik ismerős - 48 órán belül tiszta képet kapsz, hogy mitől lehetne jobb.</p>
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
          <h2 className="text-2xl md:text-3xl font-black text-white mb-4">AI-alapú weboldal tervezés - emberi figyelemmel, 48 óra alatt</h2>
          <p className="text-white/65 text-base max-w-2xl mx-auto mb-10 leading-relaxed">
            Az AI-t arra használjuk, amire való: gyorsabb vázlatkészítés, okosabb tartalomelőkészítés, jobb döntési alap. De minden fontosa döntést ember hoz - a te igényeid alapján.
          </p>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { emoji: '📋', title: 'Elmondod az igényeidet', desc: 'Pár kérdés a vállalkozásodról, a céljaidról és arról, amit szeretnél - nem technikai kérdőív.' },
              { emoji: '🤖', title: 'AI + szakértő tervez', desc: 'Az AI gyorsítja a vázlatkészítést, az ember ellenőrzi és személyre szabja.' },
              { emoji: '⚡', title: '48 óra alatt megkapod', desc: 'Látványterv + árajánlat + struktúra-javaslat - egy csomagban, pontosan a te vállalkozásodra.' },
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
              <span className="text-sm font-bold text-pulse-orange">48 órán belül megérkezik</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-3">Mit kapsz pontosan?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Nem egy sablonos PDF - hanem egy személyre szabott csomag, ami alapján okos döntést tudsz hozni.</p>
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

      {/* KINEK AJÁNLOTT / NEM AJÁNLOTT */}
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
            <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Néhány elkészült projekt</h2>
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
                Minden weboldal-megrendelő kap egy <strong>20.000 Ft értékű ajándék tanfolyamot</strong> a Digitális TudásTér kínálatából. Választhatsz Google, Canva, AI vagy webshop-kezelési képzést - olyat, ami a legjobban segíti a célodat.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Google alkalmazások', 'Canva dizájn', 'AI alapozó', 'AI a munkában', 'Webshop admin'].map(t => (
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
            <h2 className="text-2xl md:text-3xl font-black text-white mb-3">5 lépés - és végre tisztán látod, mit kell tenned</h2>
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
            <div className="relative px-8 py-12 text-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #0D0517 0%, #2D0D5C 45%, #1E0D35 100%)' }}>
              <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-30 pointer-events-none"
                style={{ background: 'radial-gradient(circle, #FF7A1A 0%, transparent 70%)', transform: 'translate(30%, -30%)', filter: 'blur(50px)' }} />
              <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-20 pointer-events-none"
                style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', transform: 'translate(-30%, 30%)', filter: 'blur(50px)' }} />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
                  style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.4)' }}>
                  <Clock className="w-4 h-4 text-pulse-orange" />
                  <span className="text-sm font-bold text-pulse-orange">48 óra alatt válaszolok</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Kérem az árajánlatot</h2>
                <p className="text-white/65 mb-8 leading-relaxed">
                  Töltsd ki a részletes weboldal-kérdőívet - 48 órán belül visszajelzünk személyre szabott látványtervvel és árajánlattal. Kötelezettség nélkül.
                </p>
                <Link to="/latvanyterves-arajanlat"
                  className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl text-white font-black text-lg transition-all hover:scale-105 hover:brightness-110 shadow-2xl"
                  style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 12px 40px rgba(255,122,26,0.5)' }}>
                  <Globe className="w-6 h-6" />
                  Kitöltöm a weboldal-kérdőívet
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <p className="text-xs text-white/65 mt-4">Ingyenes · Kötelezettség nélkül · 48 óra alatt válaszolunk</p>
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
            <span className="text-sm font-bold text-pulse-orange">Már 249.000 Ft-tól</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Kapj látványtervet 48 órán belül - kötelezettség nélkül</h2>
          <p className="text-white/60 mb-8 leading-relaxed">Az árajánlat ingyenes. Ha tetszik az irány - elindítjuk. Ha nem - nem fizetsz semmit.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/latvanyterves-arajanlat"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-black text-base transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 8px 32px rgba(255,122,26,0.4)' }}>
              <Globe className="w-5 h-5" /> Kérem az árajánlatot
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
            <p className="text-white/70 text-xs">AI weboldal</p>
            <p className="text-pulse-orange font-black text-sm">249.000 Ft-tól · 48 óra</p>
          </div>
          <Link to="/latvanyterves-arajanlat"
            className="shrink-0 px-5 py-2.5 rounded-xl text-white font-black text-sm"
            style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 4px 16px rgba(255,122,26,0.4)' }}>
            Árajánlatot kérek →
          </Link>
        </div>
      </div>
    </div>
  );
}