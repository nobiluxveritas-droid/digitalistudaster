import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ShoppingCart, ArrowRight } from 'lucide-react';

const HERO_IMG = 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1400&q=80';
const SIDE_IMG = 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80';
import SectionWrapper from '../components/shared/SectionWrapper';
import SectionHeading from '../components/shared/SectionHeading';
import CTAButton from '../components/shared/CTAButton';
import ContactForm from '../components/shared/ContactForm';
import CTASection from '../components/shared/CTASection';
import ParallaxHeroBackground from '../components/shared/ParallaxHeroBackground';

const platforms = [
{ title: 'UNAS', desc: 'Magyar fejlesztésű, megbízható, kisvállalkozóknak ideális webshop rendszer.' },
{ title: 'Shoprenter', desc: 'Prémium magyar webshop platform, komolyabb kínálathoz és forgalomhoz.' },
{ title: 'WooCommerce', desc: 'WordPress alapú webshop - ha weblap és webshop egyben kell.' }];


const features = [
'Felépített, feltöltött webshop',
'Fizetési módok beállítva',
'Szállítási módok konfigurálva',
'Admin felület betanítás',
'Termékfeltöltés oktatás',
'30 napos utókövetés'];


export default function WebShop() {
  useEffect(() => {
    document.title = 'Webshop Készítés UNAS, Shoprenter, WooCommerce | Digitális TudásTér';
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <ParallaxHeroBackground
          src={HERO_IMG}
          speed={0.06}
          imgStyle={{ opacity: 0.20 }}
        />
        <div className="relative z-10 max-w-5xl mx-auto px-4 pt-16 pb-24 md:pt-24 md:pb-32">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 border"
              style={{ background: 'rgba(249,115,22,0.15)', borderColor: 'rgba(249,115,22,0.4)' }}>
                <ShoppingCart className="w-4 h-4 text-pulse-orange" />
                <span className="text-sm font-semibold text-pulse-orange">Webshop fejlesztés</span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">
                Webshop készítés -{' '}
                <span style={{ background: 'linear-gradient(90deg, #F97316, #EAB308)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  betanítással együtt.
                </span>
              </motion.h1>
              <p className="text-lg text-white/70 max-w-xl mb-8 leading-relaxed">
                Nem csak megkapod - érteni is fogod. Termékfeltöltéstől a rendeléskezelésig megtanítjuk az egész rendszert.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="/webshop-kerdoiv"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-white font-bold text-base transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #F97316, #C2410C)', boxShadow: '0 8px 32px rgba(249,115,22,0.4)' }}>
                  Kitöltöm a webshop kérdőívet <ArrowRight className="w-5 h-5" />
                </a>
                <CTAButton to="/konzultacio" variant="outline" size="lg">Kérdésem van</CTAButton>
              </div>
            </div>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            className="hidden md:block relative">
              <div className="absolute -top-6 -right-6 w-48 h-48 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)' }} />
              <img src={SIDE_IMG} alt="Webshop készítés"
              className="w-full rounded-2xl shadow-2xl"
              style={{ border: '2px solid rgba(255,255,255,0.1)', transform: 'rotate(1.5deg)' }} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bevezőtő */}
      <section className="bg-deep-purple py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg md:text-xl text-white/85 leading-relaxed">
            Egy webshop nem csak technikai megoldás. Termékek feltöltése, rendelések kezelése, szállítás, ügyfélkommunikáció - mindezt neked kell majd nap mint nap csinálnod. Mi nem csak megépítjük a webshopod - megtanítunk benne dolgozni.
          </p>
        </div>
      </section>

      {/* Platformok */}
      <SectionWrapper>
        <SectionHeading title="Platformok" subtitle="A cégedhez legjobban illeszkedő rendszert választjuk." center />
        <div className="grid sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {platforms.map((p, i) =>
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: i * 0.1 }}
          className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-all"
          style={{ borderTop: `4px solid ${['#7C3AED', '#F97316', '#0EA5E9'][i]}` }}>
              <ShoppingCart className="w-8 h-8 mx-auto mb-3" style={{ color: ['#7C3AED', '#F97316', '#0EA5E9'][i] }} />
              <h3 className="font-bold text-deep-purple text-lg mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.desc}</p>
            </motion.div>
          )}
        </div>
      </SectionWrapper>

      {/* Mit kapsz */}
      <SectionWrapper alt>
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
      <SectionWrapper>
        <div className="max-w-2xl mx-auto text-center">
          <div className="bg-white rounded-3xl border border-soft-border p-10 shadow-sm">
            <h2 className="text-2xl md:text-3xl font-bold text-deep-purple mb-3">Webshop készítés már 299 000 Ft-tól</h2>
            <p className="text-muted-foreground mb-6">Pontos árajánlatért töltsd ki a kérdőívet.</p>
            <a href="/webshop-kerdoiv"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-bold text-base transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #F97316, #C2410C)', boxShadow: '0 8px 32px rgba(249,115,22,0.4)' }}>
              Kitöltöm a webshop kérdőívet <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </SectionWrapper>

      {/* Kérdőív CTA blokk */}
      <SectionWrapper>
        <div className="max-w-2xl mx-auto">
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-soft-border">
            <div className="relative px-8 py-12 text-center overflow-hidden" style={{ background: 'linear-gradient(135deg, #0D0517 0%, #2D1060 45%, #1E0D35 100%)' }}>
              <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-30 pointer-events-none"
              style={{ background: 'radial-gradient(circle, #FF7A1A 0%, transparent 70%)', transform: 'translate(30%, -30%)', filter: 'blur(50px)' }} />
              <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-20 pointer-events-none"
              style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', transform: 'translate(-30%, 30%)', filter: 'blur(50px)' }} />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
                style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.4)' }}>
                  <ShoppingCart className="w-4 h-4 text-pulse-orange" />
                  <span className="text-sm font-bold text-pulse-orange">Indulj tervvel, ne vakon</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-white mb-3">Töltsd ki a webshop-előkészítő kérdőívet</h2>
                <p className="text-white/65 text-sm leading-relaxed mb-7 max-w-lg mx-auto">
                  10 perc, 30 kérdés - és 2 munkanapon belül kapsz személyre szabott látványtervet és árajánlatot. Nincs előzetes kötelezettség.
                </p>
                <a href="/webshop-kerdoiv"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-black text-base transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 8px 32px rgba(255,122,26,0.4)' }}>
                  Kitöltöm a kérdőívet <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper alt id="form">
        <div className="max-w-2xl mx-auto">
          <ContactForm defaultInterest="Webshop" title="Webshop ajánlatkérés" />
        </div>
      </SectionWrapper>

      <CTASection title="Indítsuk el a webshopodat!" buttons={[
      { label: 'Kitöltöm a webshop kérdőívet', to: '/webshop-kerdoiv' },
      { label: 'Kérdésem van', to: '/konzultacio' }]
      } />
    </div>);

}