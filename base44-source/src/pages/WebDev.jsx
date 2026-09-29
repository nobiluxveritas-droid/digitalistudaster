import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Globe, ShoppingCart, Layers, Cpu, FileText, Megaphone, BookOpen, RefreshCw, ArrowRight, Sparkles } from 'lucide-react';

const HERO_IMG = 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=1400&q=80';
const SIDE_IMG = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80';
import SectionWrapper from '../components/shared/SectionWrapper';
import SectionHeading from '../components/shared/SectionHeading';
import CTAButton from '../components/shared/CTAButton';
import ContactForm from '../components/shared/ContactForm';
import CTASection from '../components/shared/CTASection';
import ParallaxHeroBackground from '../components/shared/ParallaxHeroBackground';

const platforms = [
{ icon: Globe, title: 'WordPress + Elementor Pro', desc: 'Szerkeszthető, modern, saját kézben tartható', color: '#7C3AED' },
{ icon: ShoppingCart, title: 'WooCommerce', desc: 'Ha webshop is kell a weboldalhoz', color: '#F97316' },
{ icon: Layers, title: 'Wix', desc: 'Gyors, egyszerű, könnyen kezelhető', color: '#0EA5E9' },
{ icon: Cpu, title: 'AI-alapú oldalak', desc: 'Modern megoldások gyorsan indulóknak', color: '#22C55E' }];


const types = [
{ icon: Globe, title: 'Bemutatkozó oldal', desc: 'Egyszerű, elegáns weboldal, ami bemutatja, mit kínálsz.', color: '#7C3AED' },
{ icon: FileText, title: 'Szolgáltatói weboldal', desc: 'Részletes szolgáltatás-bemutató, ami bizalmat épít és ügyfeleket hoz.', color: '#F97316' },
{ icon: Megaphone, title: 'Landing page', desc: 'Konverzióra optimalizált egyoldalas kampányfelület.', color: '#0EA5E9' },
{ icon: BookOpen, title: 'Oktatási oldal', desc: 'Tanfolyamok és képzések bemutatására alkalmas felület.', color: '#22C55E' },
{ icon: Globe, title: 'Weboldal felújítás', desc: 'Meglévő oldalad korszerűsítése és újratervezése.', color: '#EAB308' },
{ icon: RefreshCw, title: 'Webshop + oktatás csomag', desc: 'Elkészítjük a webshopod, és megtanítunk benne dolgozni - termékfeltöltéstől a rendeléskezelésig.', color: '#EC4899' }];


const features = [
'Egyedi arculatú, modern weboldal',
'Mobilra optimalizált megjelenés',
'Gyors betöltési sebesség',
'Adminfelület betanítás személyesen',
'30 napos utókövetés és támogatás',
'SEO alapbeállítások'];


const process = [
{ num: '1', title: 'Konzultáció', desc: 'Megbeszéljük az igényeket' },
{ num: '2', title: 'Ajánlat', desc: 'Pontos ár és határidő' },
{ num: '3', title: 'Tervezés', desc: 'Design és struktúra' },
{ num: '4', title: 'Fejlesztés', desc: 'Elkészítjük az oldalt' },
{ num: '5', title: 'Átadás + oktatás', desc: 'Megtanítjuk kezelni' }];


export default function WebDev() {
  useEffect(() => {
    document.title = 'Weboldal Készítés | Digitális TudásTér';
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <ParallaxHeroBackground
          src={HERO_IMG}
          speed={0.06}
          imgStyle={{ opacity: 0.25 }}
        />
        <div className="relative z-10 max-w-5xl mx-auto px-4 pt-16 pb-24 md:pt-24 md:pb-32">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 border"
              style={{ background: 'rgba(124,58,237,0.2)', borderColor: 'rgba(124,58,237,0.4)' }}>
                <Globe className="w-4 h-4 text-purple-300" />
                <span className="text-sm font-semibold text-purple-300">Weboldal fejlesztés</span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">
                Weboldal készítés -{' '}
                <span style={{ background: 'linear-gradient(90deg, #F97316, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  oktatással együtt.
                </span>
              </motion.h1>
              <p className="text-lg text-white/70 max-w-xl mb-8 leading-relaxed">
                Nem csak elkészítjük - meg is tanítjuk kezelni. Az átadás után végigvezetünk az admin felületen, amíg magabiztos nem leszel.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="/latvanyterves-arajanlat"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-white font-bold text-base transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #F97316, #C2410C)', boxShadow: '0 8px 32px rgba(249,115,22,0.4)' }}>
                  Kitöltöm a weboldal kérdőívet <ArrowRight className="w-5 h-5" />
                </a>
                <CTAButton to="/konzultacio" variant="outline" size="lg">Kérdésem van</CTAButton>
              </div>
            </div>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            className="hidden md:block relative">
              <div className="absolute -top-6 -left-6 w-48 h-48 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.12) 0%, transparent 70%)' }} />
              <img src={SIDE_IMG} alt="Weboldal fejlesztés"
              className="w-full rounded-2xl shadow-2xl"
              style={{ border: '2px solid rgba(255,255,255,0.1)', transform: 'rotate(-1.5deg)' }} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bevezető sötétlila */}
      <section className="py-14 px-4" style={{ background: 'linear-gradient(135deg, #1E0A3C 0%, #2D1B69 50%, #1A0533 100%)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg md:text-xl text-white/85 leading-relaxed">
            A legtöbb ügyfél egy kész weboldalt kap - és fogalma sincs, hogyan kezelje. Mi másképp dolgozunk: az átadás után végigvezetünk az admin felületen, amíg magabiztos nem leszel.
          </p>
        </div>
      </section>

      {/* Mivel dolgozunk */}
      <SectionWrapper>
        <SectionHeading title="Mivel dolgozunk?" center />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {platforms.map((p, i) =>
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: i * 0.08 }}
          className="bg-white rounded-2xl p-6 hover:shadow-lg transition-all"
          style={{ borderTop: `4px solid ${p.color}` }}>
              <p.icon className="w-8 h-8 mb-3" style={{ color: p.color }} />
              <h3 className="font-bold text-graphite mb-1">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.desc}</p>
            </motion.div>
          )}
        </div>
      </SectionWrapper>

      {/* Típusok - 6 kártya */}
      <SectionWrapper alt>
        <SectionHeading title="Milyen típusú oldalakat készítünk?" center />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {types.map((t, i) =>
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: i * 0.08 }}
          className="bg-white rounded-2xl p-6 hover:shadow-md transition-all"
          style={{ borderTop: `4px solid ${t.color}` }}>
              <t.icon className="w-8 h-8 mb-3" style={{ color: t.color }} />
              <h3 className="font-bold text-graphite mb-1">{t.title}</h3>
              <p className="text-sm text-muted-foreground">{t.desc}</p>
            </motion.div>
          )}
        </div>
      </SectionWrapper>

      {/* Mit kapsz */}
      <SectionWrapper>
        <SectionHeading title="Mit kapsz?" center />
        <div className="grid sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
          {features.map((f, i) =>
          <div key={i} className="flex items-center gap-3 bg-white rounded-2xl border border-soft-border p-4">
              <CheckCircle className="w-5 h-5 text-pulse-orange shrink-0" />
              <span className="text-graphite">{f}</span>
            </div>
          )}
        </div>
      </SectionWrapper>

      {/* Ár */}
      <SectionWrapper alt>
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-3xl border border-soft-border p-10 shadow-sm">
          <h2 className="text-2xl md:text-3xl font-bold text-deep-purple mb-3">Weboldal készítés már 249 000 Ft-tól</h2>
          <p className="text-muted-foreground mb-6">Az ár az oldal méretétől és funkcióitól függ. Pontos ajánlatért töltsd ki a kérdőívet.</p>
          <a href="/latvanyterves-arajanlat"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-bold text-base transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #F97316, #C2410C)', boxShadow: '0 8px 32px rgba(249,115,22,0.4)' }}>
            Kitöltöm a weboldal kérdőívet <ArrowRight className="w-5 h-5" />
          </a>
          </div>
        </div>
      </SectionWrapper>

      {/* Folyamat */}
      <SectionWrapper>
        <SectionHeading title="A folyamat" subtitle="Átlátható, lépésről lépésre." center />
        <div className="flex flex-col md:flex-row gap-4 max-w-5xl mx-auto">
          {process.map((s, i) =>
          <div key={i} className="flex-1 bg-white rounded-2xl border border-soft-border p-6 relative overflow-hidden text-center">
              <span className="text-5xl font-black text-pulse-orange/10 absolute top-2 right-3">{s.num}</span>
              <div className="w-10 h-10 rounded-full bg-pulse-orange text-white font-bold flex items-center justify-center mx-auto mb-3 text-lg">{s.num}</div>
              <h3 className="font-bold text-graphite mb-1">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </div>
          )}
        </div>
      </SectionWrapper>

      {/* Látványterves árajánlat CTA */}
      <SectionWrapper>
        <div className="max-w-2xl mx-auto">
          <div className="rounded-3xl overflow-hidden shadow-lg">
            <div className="relative px-8 py-12 text-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #0D0517 0%, #2D1060 45%, #1E0D35 100%)' }}>
              <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-30 pointer-events-none"
              style={{ background: 'radial-gradient(circle, #FF7A1A 0%, transparent 70%)', transform: 'translate(30%, -30%)', filter: 'blur(50px)' }} />
              <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-20 pointer-events-none"
              style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', transform: 'translate(-30%, 30%)', filter: 'blur(50px)' }} />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
                style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.4)' }}>
                  <Globe className="w-4 h-4 text-pulse-orange" />
                  <span className="text-sm font-bold text-pulse-orange">Tölts ki egy kérdőívet - mi elkészítjük a látványtervet</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Kérj látványterves árajánlatot!</h2>
                <p className="text-white/65 text-sm leading-relaxed mb-7 max-w-lg mx-auto">
                  Tölts ki egy 5-10 perces kérdőívet, adj meg legalább 3 inspiráló weboldalt, és 2 munkanapon belül elkészítjük az első vizuális irányt és az árajánlatot. Nincs előzetes kötelezettség.
                </p>
                <a href="/latvanyterves-arajanlat"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-black text-base transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 8px 32px rgba(255,122,26,0.4)' }}>
                  Kitöltöm a weboldal kérdőívet <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper alt id="form">
        <div className="max-w-2xl mx-auto">
          <ContactForm defaultInterest="Weboldal" title="Weboldal ajánlatkérés" />
        </div>
      </SectionWrapper>

      <CTASection title="Kezdjük el a weboldaladat!" buttons={[
      { label: 'Kitöltöm a weboldal kérdőívet', to: '/latvanyterves-arajanlat' },
      { label: 'Kérdésem van', to: '/konzultacio' }]
      } />
    </div>);

}