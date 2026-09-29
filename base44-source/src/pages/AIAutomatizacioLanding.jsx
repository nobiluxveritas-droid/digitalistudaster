import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Cpu, CheckCircle, ArrowRight, MessageCircle, Sparkles, Clock,
  ChevronDown, ChevronUp, Star, Zap, X, TrendingUp, ExternalLink,
  BarChart2, Mail, FileText, Users, RefreshCw, Settings
} from 'lucide-react';
import SectionWrapper from '../components/shared/SectionWrapper';

const REFS = [
  { name: 'BudapestVirágküldés24', url: 'https://www.budapestviragkuldes24.hu', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/810be64d9_Kepernyofoto2026-06-12-31020.png' },
  { name: 'R.A.I.', url: 'https://www.rai.hu', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/2950077fa_Kepernyofoto2026-06-12-31155.png' },
  { name: 'H-T', url: 'https://www.h-t.hu', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/7c85d3fd8_Kepernyofoto2026-06-12-31226.png' },
  { name: '7S Hair', url: 'https://www.7shair.com', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/aa4e5959f_Kepernyofoto2026-06-12-31333.png' },
  { name: 'higiM.hu', url: 'https://www.higim.hu', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/9fd1fe8fa_Kepernyofoto2026-06-12-31447.png' },
  { name: 'Roland Toys', url: 'https://www.roland-toys.eu', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/593566e43_Kepernyofoto2026-06-12-31659.png' },
];

const problems = [
  { emoji: '⏰', text: 'Rengeteg időt tölt az adatok másolásával, táblázatok frissítésével, e-mailek megírásával.' },
  { emoji: '📋', text: 'Az ajánlatok, számlák, visszaigazolók manuálisan készülnek - mindig kicsit más formában.' },
  { emoji: '🔄', text: 'Ugyanazokat a lépéseket ismétli meg naponta - ami helyett inkább az üzlettel foglalkozna.' },
  { emoji: '💬', text: 'Ügyfélkommunikáció késlekedik, mert nincs automatikus visszajelző rendszer.' },
  { emoji: '📊', text: 'Nincsenek megbízható riportok - minden adat szétszórva, különböző helyeken.' },
  { emoji: '🤯', text: 'Tudja, hogy lehetne okosabban - de nem tudja, hol és hogyan kezdje el.' },
];

const useCases = [
  { icon: Mail, title: 'Automatikus e-mail szekvenciák', desc: 'Ajánlatkérés után automatikus visszaigazoló, emlékeztető, követő - emberi figyelem nélkül.' },
  { icon: FileText, title: 'Árajánlat és számla automatizáció', desc: 'Ajánlat generálása, elküldése, követése - egységes formában, automatikusan.' },
  { icon: BarChart2, title: 'Riport és dashboard', desc: 'Megrendelések, bevételek, ügyfélstátuszok - egy helyen, mindig aktuálisan.' },
  { icon: Users, title: 'CRM és ügyfélkezelés', desc: 'Ügyféladatok kezelése, emlékeztetők, feladatlista - automatizálva.' },
  { icon: RefreshCw, title: 'Rendszerek összekapcsolása', desc: 'Webshop, számlázó, e-mail, táblázat - mind egy folyamatba kötve.' },
  { icon: Settings, title: 'Egyedi munkafolyamatok', desc: 'Bármilyen ismétlődő folyamat, ami jelenleg manuálisan megy - automatizálható.' },
];

const forWho = [
  'KKV vagy mikrovállalkozás, ahol az adminisztrációs terher nagy, de nem bírja el egy teljes állású asszisztenst.',
  'Webshopod van, és az utánkövetés, a visszaigazolók, a raktárkészlet manuálisan megy.',
  'Sok ügyfeledet kezeled egyszerre, és az adminisztráció sokszor késik vagy elmarad.',
  'Tudod, hogy vannak ismétlődő folyamatok - de nem tudod, mi automatizálható és mi nem.',
  'Már kipróbáltál valamit, de nem tudod, hogyan illeszd össze a rendszereket.',
];

const notForWho = [
  'Ha teljesen egyedi szoftverfejlesztést keresel - mi integrációkat és automatizációkat építünk, nem from scratch szoftvert.',
  'Ha "azonnal, ma" kell megoldás - az AI automatizáció bevezetése átgondolást igényel.',
  'Ha az üzleti folyamatok még nincsenek kialakítva - előbb érdemes a folyamatokat rendbe tenni.',
];

const steps = [
  { num: '1', title: 'Kitöltöd az űrlapot', desc: 'Rövid kérdések a cégről, a folyamatokról, az eszközökről.', color: '#7C3AED' },
  { num: '2', title: 'Átnézem az igényeidet', desc: 'Megismerem a jelenlegi folyamatokat és a fájdalompontokat.', color: '#F97316' },
  { num: '3', title: 'Elkészül a javaslat', desc: 'Konkrét automatizációs lehetőségek, prioritások, becsült hatás.', color: '#0EA5E9' },
  { num: '4', title: 'Kapsz pontos ajánlatot', desc: 'Milyen rendszer, mennyi idő, mennyi kerül - átláthatóan.', color: '#22C55E' },
  { num: '5', title: 'Döntesz, kötelezettség nélkül', desc: 'Ha tetszik - elindítjuk. Ha nem - nem fizetsz semmit.', color: '#a855f7' },
];

const faqs = [
  { q: 'Mennyibe kerül egy AI automatizáció?', a: 'Egyedi árakkal dolgozunk - nincs fix listaár, mert minden cég folyamatai mások. Az ajánlatban részletesen leírjuk, mit csinálunk, mennyi ideig tart, és mennyibe kerül.' },
  { q: 'Milyen eszközökkel dolgoztok?', a: 'Make (Integromat), Zapier, n8n, Airtable, Notion, Google Workspace, HubSpot, és más integrációs platformok - a te meglévő eszközödhöz igazodva.' },
  { q: 'Kell-e ehhez saját fejlesztés?', a: 'Általában nem. Az esetek nagy részében meglévő, no-code / low-code eszközöket használunk - ami olcsóbb, gyorsabb és könnyebben karbantartható.' },
  { q: 'Mennyi idő alatt készül el?', a: 'Egy kisebb automatizáció 1–2 hét alatt éles lehet. Egy összetettebb rendszer 3–6 hét. A pontos ütemezés az ajánlatban szerepel.' },
  { q: 'Mi van, ha megváltoznak a folyamatai?', a: 'Az automatizációk karbantarthatók és módosíthatók. Segítünk a változáskövetésben is.' },
  { q: 'Milyen típusú folyamatokat lehet automatizálni?', a: 'Szinte bármit, ami ismétlődik: e-mail küldés, adatmozgatás rendszerek között, riportok, ajánlatok, visszaigazolók, emlékeztetők, ügyfélkommunikáció, számlázás, CRM frissítések.' },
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

export default function AIAutomatizacioLanding() {
  return (
    <div className="pb-20 md:pb-0">

      {/* HERO */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #050D1A 0%, #0D1F3C 50%, #1A0D35 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-15"
            style={{ background: 'radial-gradient(circle, #0EA5E9 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />
          {/* Animated dots */}
          {[...Array(6)].map((_, i) => (
            <motion.div key={i}
              animate={{ opacity: [0.3, 0.8, 0.3], scale: [1, 1.2, 1] }}
              transition={{ duration: 3 + i * 0.5, repeat: Infinity, delay: i * 0.8 }}
              className="absolute w-1.5 h-1.5 rounded-full bg-white/30"
              style={{ top: `${15 + i * 12}%`, left: `${10 + i * 14}%` }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 pt-16 pb-20 md:pt-24 md:pb-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 border"
                style={{ background: 'rgba(14,165,233,0.15)', borderColor: 'rgba(14,165,233,0.4)' }}>
                <Cpu className="w-4 h-4 text-sky-400" />
                <span className="text-sm font-semibold text-sky-400">AI automatizáció cégeknek</span>
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight mb-4">
                Tegyük automatikussá azt, amit{' '}
                <span style={{ background: 'linear-gradient(90deg, #F97316, #0EA5E9)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  felesleges manuálisan csinálni.
                </span>
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="text-lg text-white/70 mb-4 leading-relaxed">
                Nézzük meg, hogy a cégednél milyen ismétlődő folyamatokat lehet automatizálni. <strong className="text-white">Egyedi árakkal, személyre szabottan.</strong> Olyanért ne fizess, amire nincs is szükséged.
              </motion.p>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
                className="flex flex-wrap gap-2 mb-8">
                {['Egyedi árak', 'Kötelezettség nélkül', 'No-code megoldások', 'Személyre szabott'].map(b => (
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
                  <Zap className="w-5 h-5" />
                  Érdekel, nézzük meg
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
              <div className="relative rounded-3xl p-6 border" style={{ background: 'rgba(255,255,255,0.05)', borderColor: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)' }}>
                <p className="text-white/70 text-xs font-semibold mb-4 uppercase tracking-wide">Automatizált folyamatok</p>
                {[
                  { label: 'Ajánlat elküldve', status: '✓ Automatikusan', color: '#22C55E' },
                  { label: 'Ügyfél visszaigazolás', status: '✓ Automatikusan', color: '#22C55E' },
                  { label: 'CRM frissítés', status: '✓ Automatikusan', color: '#22C55E' },
                  { label: 'Heti riport', status: '⏳ 8:00-kor fut', color: '#F97316' },
                  { label: 'Számla generálás', status: '✓ Automatikusan', color: '#22C55E' },
                ].map((item, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    className="flex items-center justify-between rounded-xl px-4 py-3 mb-2"
                    style={{ background: 'rgba(255,255,255,0.06)' }}>
                    <span className="text-sm text-white/80 font-medium">{item.label}</span>
                    <span className="text-xs font-bold px-2 py-1 rounded-full"
                      style={{ background: `${item.color}20`, color: item.color }}>{item.status}</span>
                  </motion.div>
                ))}
                <div className="mt-4 rounded-xl px-4 py-3 text-center"
                  style={{ background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)' }}>
                  <p className="text-pulse-orange text-xs font-bold">⏱️ Heti ~12 óra megspórolva</p>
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
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-3">Mitől megy el az idő olyasmire, amit nem kellene?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">A legtöbb KKV napi 2–4 órát tölt manuálisan elvégezhető feladatokkal. Ez havonta 40–80 óra - ami automatizálható lenne.</p>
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
              <p className="text-center text-sm font-bold text-pulse-orange">Ha valamelyik ismerős - nézzük meg együtt, mit lehet automatizálni.</p>
            </motion.div>
          </div>
        </div>
      </SectionWrapper>

      {/* MEGOLDÁS */}
      <section className="py-14 px-4" style={{ background: 'linear-gradient(135deg, #050D1A 0%, #0D1F3C 100%)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.35)' }}>
            <Sparkles className="w-4 h-4 text-pulse-orange" />
            <span className="text-sm font-bold text-pulse-orange">A megoldás</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-4">AI automatizáció - személyre szabva, mérhető eredménnyel</h2>
          <p className="text-white/65 text-base max-w-2xl mx-auto mb-10 leading-relaxed">
            Nem drága, egyedi szoftverfejlesztés. Hanem okos integrációk és automatizációk - a meglévő rendszereidre építve, no-code eszközökkel. Gyorsan, átláthatóan, karbantarthatóan.
          </p>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { emoji: '🔍', title: 'Felmérjük a folyamatokat', desc: 'Megnézzük, mi megy manuálisan, mi automatizálható, mi hoz valódi időmegtakarítást.' },
              { emoji: '⚙️', title: 'Tervezzük és bevezetjük', desc: 'Konkrét automatizációs megoldások - meglévő eszközökhöz igazítva, no-code platformokon.' },
              { emoji: '📈', title: 'Mérhető eredmény', desc: 'Kevesebb kézzel végzett munkafolyamat, kevesebb hiba, több idő az üzletre. Valóban mérhető hatás.' },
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
              <span className="text-sm font-bold text-pulse-orange">Tipikus automatizációk</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-3">Mit lehet automatizálni?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Ezek a leggyakoribb esetek - de minden cég mást igényel. Az első lépés: megnézni, mi a legfájóbb pont nálad.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {useCases.map((d, i) => (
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
      <section className="py-14 px-4" style={{ background: 'linear-gradient(160deg, #050D1A 0%, #0D1F3C 100%)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Néhány ügyfél, akiknek már segítettünk</h2>
            <p className="text-white/55">Weboldaltól webshopig, automatizációig - sokféle cég, sokféle kihívás.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {REFS.map((r, i) => (
              <motion.a key={i} href={r.url} target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -3 }} transition={{ duration: 0.2 }}
                className="group rounded-2xl overflow-hidden cursor-pointer"
                style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="flex items-center gap-1.5 px-3 py-2" style={{ background: 'rgba(5,13,26,0.97)' }}>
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
                <div className="px-3 py-2" style={{ background: 'rgba(5,13,26,0.97)' }}>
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
                Minden AI automatizáció megrendelő kap egy <strong>20.000 Ft értékű ajándék tanfolyamot</strong> a Digitális TudásTér kínálatából. Tanulj AI-t, Google-t, Canvát - azt, ami a legjobban segíti a céljaidat.
              </p>
              <div className="flex flex-wrap gap-2">
                {['AI alapozó', 'AI a munkában', 'Google alkalmazások', 'Canva dizájn', 'UNAS / Shoprenter admin'].map(t => (
                  <span key={t} className="text-xs font-semibold px-3 py-1.5 rounded-full text-white"
                    style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)' }}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* FOLYAMAT */}
      <section id="folyamat" className="py-16 px-4" style={{ background: 'linear-gradient(135deg, #050D1A 0%, #0D1F3C 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
              style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.35)' }}>
              <Star className="w-4 h-4 text-pulse-orange" />
              <span className="text-sm font-bold text-pulse-orange">A folyamat</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white mb-3">5 lépés - és végre automatikusan megy az, ami eddig manuális volt</h2>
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
              Érdekel, nézzük meg <ArrowRight className="w-5 h-5" />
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
            <div className="relative px-8 py-12 text-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #050D1A 0%, #1A0D40 45%, #0D1F3C 100%)' }}>
              <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-30 pointer-events-none"
                style={{ background: 'radial-gradient(circle, #FF7A1A 0%, transparent 70%)', transform: 'translate(30%, -30%)', filter: 'blur(50px)' }} />
              <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-20 pointer-events-none"
                style={{ background: 'radial-gradient(circle, #0EA5E9 0%, transparent 70%)', transform: 'translate(-30%, 30%)', filter: 'blur(50px)' }} />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
                  style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.4)' }}>
                  <Clock className="w-4 h-4 text-pulse-orange" />
                  <span className="text-sm font-bold text-pulse-orange">Hamar visszajelzünk</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Érdekel, nézzük meg együtt</h2>
                <p className="text-white/65 mb-8 leading-relaxed">
                  Töltsd ki az AI automatizáció felmérőt - megnézzük, milyen ismétlődő folyamatokat lehet nálad automatizálni. Ingyenes, kötelezettség nélkül.
                </p>
                <Link to="/ai-automatizacio-felmero"
                  className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl text-white font-black text-lg transition-all hover:scale-105 hover:brightness-110 shadow-2xl"
                  style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 12px 40px rgba(255,122,26,0.5)' }}>
                  <Zap className="w-6 h-6" />
                  Kitöltöm az AI felmérőt
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <p className="text-xs text-white/65 mt-4">Ingyenes · Kötelezettség nélkül · Hamar visszajelzünk</p>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ZÁRÓ CTA */}
      <section className="py-16 md:py-24 px-4" style={{ background: 'linear-gradient(160deg, #050D1A 0%, #0D1F3C 100%)' }}>
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
            style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.3)' }}>
            <TrendingUp className="w-4 h-4 text-pulse-orange" />
            <span className="text-sm font-bold text-pulse-orange">Egyedi árak, személyre szabva</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Tedd automatikussá a felesleges manuális munkát - kötelezettség nélkül</h2>
          <p className="text-white/60 mb-8 leading-relaxed">Az első lépés ingyenes: megnézzük együtt, mit lehet automatizálni. Ha tetszik - elindítjuk. Ha nem - nem fizetsz semmit.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/ai-automatizacio-felmero"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-black text-base transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 8px 32px rgba(255,122,26,0.4)' }}>
              <Zap className="w-5 h-5" /> Érdekel, nézzük meg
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
        style={{ background: 'linear-gradient(135deg, #050D1A, #0D1F3C)' }}>
        <div className="px-4 py-3 flex items-center justify-between gap-3">
          <div>
            <p className="text-white/70 text-xs">AI automatizáció</p>
            <p className="text-pulse-orange font-black text-sm">Egyedi árak · Személyre szabva</p>
          </div>
          <Link to="/ai-automatizacio-felmero"
            className="shrink-0 px-5 py-2.5 rounded-xl text-white font-black text-sm"
            style={{ background: 'linear-gradient(135deg,#FF7A1A,#C2410C)', boxShadow: '0 4px 16px rgba(255,122,26,0.4)' }}>
            Érdekel →
          </Link>
        </div>
      </div>
    </div>
  );
}