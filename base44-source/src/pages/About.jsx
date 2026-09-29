import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Globe, BookOpen, Cpu, MessageCircle, CheckCircle, Lightbulb,
  Target, Heart, Zap, Users, ArrowRight, Star, Shield, Wrench } from
'lucide-react';
import { Link } from 'react-router-dom';
import CTAButton from '../components/shared/CTAButton';
import TestimonialsSection from '../components/home/TestimonialsSection';


const PROFILE_IMG = 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/75d270b50_ChatGPTImage2026maj1922_51_34.png';

const helpItems = [
{ icon: Globe, color: '#7C3AED', title: 'Weboldal & webshop fejlesztés', desc: 'Modern, áttekinthető weboldalak és webshopok tervezése és megvalósítása, amelyeket te is önállóan tudsz majd kezelni.' },
{ icon: BookOpen, color: '#F97316', title: 'Digitális oktatás és tanfolyamok', desc: 'Érthetően, lépésről lépésre felépített képzések Google-tól az AI-ig - kezdőknek, újrakezdőknek, vállalkozóknak.' },
{ icon: Cpu, color: '#0EA5E9', title: 'AI és automatizáció érthetően', desc: 'Mire való az AI, hogyan tudod valóban hasznosítani? Nem hype, hanem valódi, azonnal alkalmazható megközelítés.' },
{ icon: MessageCircle, color: '#22C55E', title: 'Egyéni konzultáció', desc: 'Személyre szabott tanácsadás - megvizsgáljuk, hol tartasz, mi hiányzik, és mi a következő logikus lépés.' },
{ icon: Target, color: '#DB2777', title: 'Online jelenlét és digitális működés', desc: 'Segítek átláthatóbbá, működőbbé és fenntarthatóbbá tenni a digitális jelenlétedet - legyen szó vállalkozásról vagy személyes fejlődésről.' }];


const problems = [
'Van weboldalam vagy webshopom, de nem tudom önállóan kezelni.',
'Szeretnék online fejlődni, de nem tudom, hol kezdjem.',
'Túl sok az eszköz, túl sok a platform - nem látom át.',
'Szükségem lenne segítségre, de nem informatikai szakszavakban.',
'Szeretnék modern digitális megoldásokat használni, de nem akarok elveszni bennük.',
'Érdekel az AI és az automatizáció, de érthető magyarázatra van szükségem.',
'Olyan rendszert szeretnék, amit a fejlesztő nélkül is tudok használni.',
'Nem csak egy weboldalt akarok, hanem működő digitális alapot.'];


const workStyle = [
{ icon: Lightbulb, title: 'Érthetőség', desc: 'Soha nem informatikai zsargonban beszélek. Az emberek megértik, amit mondok - és ez nem véletlen, hanem szándékos.' },
{ icon: Wrench, title: 'Gyakorlatiasság', desc: 'Minden tanács, minden megoldás azonnal alkalmazható. Nem elméletet adok, hanem eszközt.' },
{ icon: Heart, title: 'Személyre szabott megközelítés', desc: 'Nincs két egyforma helyzet. Az én megközelítésem is mindig a te valóságodhoz igazodik.' },
{ icon: Shield, title: 'Hosszú távon használható tudás', desc: 'Azt csinálom, hogy utána te is menni tudsz tovább. A cél a függetlenség, nem a függés.' },
{ icon: Star, title: 'Nem hype, hanem valódi segítség', desc: 'Rengeteg zajban élünk. Én azokat a dolgokat mutatom meg, amelyek valóban működnek - a többit félreteszem.' }];


const whyDiff = [
{ icon: MessageCircle, text: 'Nem informatikai szaknyelven magyarázok - emberi nyelven kommunikálok.' },
{ icon: Zap, text: 'Gyakorlati, azonnal használható tudást adok, nem elvont elméletet.' },
{ icon: Users, text: 'Kezdőknek is érthető, vállalkozóknak is valóban hasznos.' },
{ icon: ArrowRight, text: 'Tanulásból akár konkrét megvalósításig is elviszlek - ha arra van szükséged.' },
{ icon: Cpu, text: 'AI témákban óvatos, érthető és mindig gyakorlati szemléletet képviselek.' },
{ icon: Shield, text: 'Nem hype-ot árulok - valódi digitális segítséget adok.' },
{ icon: Target, text: 'Nem informatikai projektet adok el, hanem érthető, működő megoldást.' }];


export default function About() {
  useEffect(() => {
    document.title = 'Bartos Balázs – Webfejlesztő és Digitális Oktató | Digitális TudásTér';
  }, []);

  return (
    <div className="bg-white">
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="px-4 sm:px-6 lg:px-8 pt-16 pb-24 md:pt-24 md:pb-32" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left: photo */}
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}
            className="flex justify-center lg:justify-start">
              <div className="relative">
                <div className="absolute -top-8 -left-8 w-56 h-56 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)' }} />
                <div className="absolute -bottom-4 -right-4 w-40 h-40 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.10) 0%, transparent 70%)' }} />
                <img src={PROFILE_IMG} alt="Bartos Balázs"
                className="relative z-10 w-full max-w-[360px] object-contain"
                style={{ borderRadius: '24px', transform: 'rotate(1.5deg)', boxShadow: '12px 16px 56px rgba(249,115,22,0.5), 0 0 80px rgba(124,58,237,0.2)', minHeight: '460px', maxHeight: '580px', display: 'block' }} />
              </div>
            </motion.div>

            {/* Right: text */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col justify-center pt-4">
              <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-6 w-fit" style={{ background: 'rgba(249,115,22,0.15)', border: '1px solid rgba(249,115,22,0.3)' }}>
                <span className="text-sm font-semibold" style={{ color: '#F97316' }}>Digitális TudásTér</span>
              </div>
              <h1 className="mb-6 leading-tight">
                <span className="block text-4xl md:text-5xl lg:text-6xl font-black text-white">Bartos Balázs</span>
                <span className="block text-4xl md:text-5xl lg:text-6xl font-black" style={{ color: '#F97316' }}>vagyok,</span>
                <span className="block text-xl md:text-2xl font-light text-white/60 mt-2">a Digitális TudásTér megálmodója.</span>
              </h1>

              <div className="space-y-4 max-w-xl">
                <p className="text-base md:text-lg text-white/80 leading-relaxed">
                  Azért hoztam létre ezt a platformot, hogy segítsek az embereknek eligazodni a digitális világban - amely egyre nagyobb intenzitással van jelen a mindennapjainkban. Szeretném, ha ez az új, szinte végtelen univerzum <strong className="text-white">ne bizonytalanságot, hanem lehetőséget</strong> jelentene azok számára is, akik ma még túl gyorsnak, túl technikainak vagy túl bonyolultnak érzik.
                </p>
                <p className="text-base text-white/60 leading-relaxed">
                  Több mint 5 éve foglalkozom cégek, vállalkozások és szakemberek online jelenlétével. Weboldalakkal, webshopokkal, digitális rendszerekkel, oktatással és gyakorlati támogatással dolgozom. Ez idő alatt egyértelművé vált számomra, hogy sokan nem azért akadnak el, mert ne lennének képesek fejlődni - hanem azért, mert a digitális világ <strong className="text-white/80">gyakran túl bonyolultan, túl technikai nyelven és túl gyors tempóban</strong> érkezik hozzájuk.
                </p>
                <p className="text-base text-white/60 leading-relaxed">
                  A Digitális TudásTérrel ezen szeretnék változtatni. Érthetően, emberi nyelven, gyakorlati megközelítéssel - hogy a digitális eszközök ne terhet, hanem valódi lehetőséget jelentsenek.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 mt-8">
                <CTAButton to="/konzultacio" size="lg">Konzultációt kérek</CTAButton>
                <CTAButton to="/tanfolyamok" variant="outline" size="lg">Tanfolyamok</CTAButton>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── MIBEN TUDOK SEGÍTENI ──────────────────────────────── */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8" style={{ background: '#FAFAFF' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block text-sm font-bold uppercase tracking-widest mb-3" style={{ color: '#7C3AED' }}>Segítség, amit kínálok</span>
            <h2 className="text-3xl md:text-4xl font-black text-deep-purple mb-4">Miben tudok segíteni?</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Mindenki mást igényel. Neked is megtalálom azt a pontot, ahol valóban tudok hozzáadni.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {helpItems.map((item, i) =>
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.07 }}
            className="bg-white rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group"
            style={{ border: '1px solid #E8DED3' }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110"
              style={{ background: item.color + '18' }}>
                  <item.icon className="w-6 h-6" style={{ color: item.color }} />
                </div>
                <h3 className="font-bold text-graphite mb-2 text-base">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ── PROBLÉMÁK ─────────────────────────────────────────── */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-sm font-bold uppercase tracking-widest mb-3" style={{ color: '#F97316' }}>Ismerős?</span>
              <h2 className="text-3xl md:text-4xl font-black text-deep-purple mb-5">Milyen problémákkal keresnek meg leggyakrabban?</h2>
              <p className="text-muted-foreground text-base leading-relaxed mb-6">
                Ha az alábbiak bármelyike ismerős, jó helyen jársz. Ezek a leggyakoribb helyzetek, amelyekkel hozzám fordulnak - és amelyekre van megoldásom.
              </p>
              <Link to="/konzultacio" className="inline-flex items-center gap-2 text-sm font-bold" style={{ color: '#F97316' }}>
                Mesélj nekem a helyzetedről <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {problems.map((p, i) =>
              <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 rounded-xl px-4 py-3.5"
              style={{ background: '#FFF7F0', border: '1px solid #FFE4CC' }}>
                  <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: '#F97316' }} />
                  <span className="text-sm text-graphite leading-relaxed">„{p}"</span>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── HOGYAN DOLGOZOM ───────────────────────────────────── */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="inline-block text-sm font-bold uppercase tracking-widest mb-3" style={{ color: '#F97316' }}>Szemlélet</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Hogyan dolgozom?</h2>
            <p className="text-white/55 text-lg max-w-2xl mx-auto">
              Nem egy projekt átadásában gondolkodom. Abban, hogy te is magabiztosan menni tudj tovább.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {workStyle.map((item, i) =>
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            className="rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
              style={{ background: 'rgba(249,115,22,0.18)' }}>
                  <item.icon className="w-5 h-5" style={{ color: '#F97316' }} />
                </div>
                <h3 className="font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-white/55 leading-relaxed">{item.desc}</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ── MIÉRT MÁS ─────────────────────────────────────────── */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8" style={{ background: '#FAFAFF' }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block text-sm font-bold uppercase tracking-widest mb-3" style={{ color: '#7C3AED' }}>Más megközelítés</span>
              <h2 className="text-3xl md:text-4xl font-black text-deep-purple mb-5">Miért más a Digitális TudásTér szemlélete?</h2>
              <p className="text-muted-foreground text-base leading-relaxed">
                A piacon sok a szép prezentáció, a marketing szöveg és a bonyolult rendszer. Én más utat választottam: érthetőséget, őszinteséget és valódi hasznosságot. Ez az alapja mindennek, amit csinálok.
              </p>
            </div>
            <div className="space-y-3">
              {whyDiff.map((item, i) =>
              <motion.div key={i} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="flex items-start gap-3 bg-white rounded-2xl p-4 hover:shadow-md transition-all"
              style={{ border: '1px solid #E8DED3' }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: '#F3E8FF' }}>
                    <item.icon className="w-4 h-4" style={{ color: '#7C3AED' }} />
                  </div>
                  <span className="text-sm text-graphite leading-relaxed">{item.text}</span>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── NEM EGYEDÜL GONDOLKODOM ───────────────────────────── */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl p-8 md:p-12 text-center"
          style={{ background: 'linear-gradient(135deg, #F3E8FF 0%, #FFF7F0 100%)', border: '1px solid #E8DED3' }}>
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #F97316)' }}>
              <Users className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-deep-purple mb-4">Nem egyedül gondolkodom</h2>
            <p className="text-muted-foreground text-base leading-relaxed max-w-2xl mx-auto">A Digitális TudásTér mögött az én szemléletem és tapasztalatom áll - de ahol a projekt jellege igényli, csapatban gondolkodunk és dolgozunk, hogy a lehető legjobb megoldás szülessen meg. A cél mindig az, hogy Te a lehető legjobb eredményt kapd.

            </p>
          </motion.div>
        </div>
      </section>



      <TestimonialsSection compact />

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
          style={{ background: 'rgba(249,115,22,0.18)', border: '1px solid rgba(249,115,22,0.3)' }}>
            <Heart className="w-8 h-8" style={{ color: '#F97316' }} />
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4">Kezdjünk el együtt dolgozni!</h2>
          <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
            Ha szeretnél egy átláthatóbb, érthetőbb és működő digitális irányt, nézzük meg együtt, mire van most valóban szükséged.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/konzultacio"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-bold text-base"
            style={{ background: '#F97316', boxShadow: '0 8px 32px rgba(249,115,22,0.4)' }}>
              Konzultációt kérek <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/tanfolyamok"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-base border-2 transition-colors"
            style={{ borderColor: 'rgba(255,255,255,0.25)', color: 'white' }}>
              Tanfolyamok megtekintése
            </Link>
          </div>
        </div>
      </section>
    </div>);

}