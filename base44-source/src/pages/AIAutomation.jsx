import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, MessageSquare, BarChart3, Settings, Crown, CheckCircle, ArrowRight, Sparkles, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionWrapper from '../components/shared/SectionWrapper';
import SectionHeading from '../components/shared/SectionHeading';
import CTAButton from '../components/shared/CTAButton';
import ContactForm from '../components/shared/ContactForm';
import CTASection from '../components/shared/CTASection';
import FAQSection from '../components/shared/FAQSection';
import ParallaxHeroBackground from '../components/shared/ParallaxHeroBackground';

const HERO_IMG = 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=1400&q=80';
const SIDE_IMG = 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&q=80';
const BANNER_IMG = 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=80';

const areas = [
{ icon: FileText, text: 'Ismétlődő adminisztratív feladatok feltérképezése' },
{ icon: MessageSquare, text: 'Ügyfélkommunikáció támogatása' },
{ icon: BarChart3, text: 'Ajánlatkérés / érdeklődés feldolgozás előkészítése' },
{ icon: Settings, text: 'Tartalomkészítési folyamatok gyorsítása' },
{ icon: FileText, text: 'Belső tudásanyagok rendezése' },
{ icon: MessageSquare, text: 'Automatizált válaszfolyamatok előkészítése' },
{ icon: Settings, text: 'AI-alapú szöveg, e-mail, dokumentum támogatás' },
{ icon: BarChart3, text: 'Egyszerű munkafolyamat-automatizálási javaslatok' }];


const steps = [
{ num: '01', title: 'Első konzultáció', desc: 'Igényfelmérés és jelenlegi helyzet megértése' },
{ num: '02', title: 'Folyamatok áttekintése', desc: 'A napi működés feltérképezése' },
{ num: '03', title: 'Automatizálható pontok', desc: 'Lehetőségek azonosítása' },
{ num: '04', title: 'Javaslat', desc: 'Eszközök és megoldási irányok' },
{ num: '05', title: 'Bevezetési terv', desc: 'Ütemezés és prioritások' },
{ num: '06', title: 'Támogatás', desc: 'Opcionális kivitelezés és kísérés' }];


export default function AIAutomation() {
  useEffect(() => {
    document.title = 'AI Automatizáció Cégeknek – Audit és Rendszertervezés | Digitális TudásTér';
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #2D1060 50%, #1E0D35 100%)' }}>
        <ParallaxHeroBackground
          src={HERO_IMG}
          speed={0.06}
          imgStyle={{ opacity: 0.30 }}
          overlayStyle={{ background: 'linear-gradient(160deg, rgba(13,5,23,0.85) 0%, rgba(45,16,96,0.75) 50%, rgba(30,13,53,0.9) 100%)' }}
        />
        <div className="relative z-10 max-w-5xl mx-auto px-4 pt-16 pb-24 md:pt-24 md:pb-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring' }}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 border"
              style={{ background: 'rgba(168,85,247,0.2)', borderColor: 'rgba(168,85,247,0.5)' }}>
                <Crown className="w-4 h-4" style={{ color: '#c084fc' }} />
                <span className="text-sm font-semibold" style={{ color: '#c084fc' }}>Prémium üzleti szolgáltatás</span>
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-5xl font-black text-white leading-tight mb-5">
                AI automatizáció -{' '}
                <span style={{ background: 'linear-gradient(90deg, #F97316, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  ott, ahol valóban időt spórol.
                </span>
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="text-lg text-white/70 max-w-xl mb-8 leading-relaxed">
                Segítünk feltérképezni, hol lehet az AI-t és az automatizációt ésszerűen beépíteni a mindennapi működésbe – túlzás, varázsígéretek és felesleges bonyolítás nélkül.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-4">
                <a href="/ai-automatizacio-felmero"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-white font-bold text-base transition-all hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #F97316, #C2410C)', boxShadow: '0 8px 32px rgba(249,115,22,0.4)' }}>
                  Kitöltöm az AI kérdőívet <ArrowRight className="w-5 h-5" />
                </a>
                <CTAButton to="/konzultacio" variant="outline" size="lg">Kérdésem van</CTAButton>
              </motion.div>
            </div>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
            className="hidden md:block relative">
              <div className="absolute -top-8 -left-8 w-64 h-64 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)' }} />
              <div className="absolute -bottom-4 -right-4 w-40 h-40 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.10) 0%, transparent 70%)' }} />
              <img src={SIDE_IMG} alt="AI automatizáció"
              className="w-full rounded-2xl shadow-2xl relative z-10"
              style={{ border: '1px solid rgba(168,85,247,0.3)', transform: 'rotate(-1.5deg)' }} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Audience */}
      <SectionWrapper>
        <div className="max-w-3xl mx-auto">
          <SectionHeading title="Kinek szól?" center={false} />
          <div className="grid sm:grid-cols-2 gap-3">
            {[
            'Kis- és középvállalkozásoknak',
            'Szolgáltató cégeknek',
            'Webshopoknak',
            'Adminisztratív terhekkel küzdő vállalkozásoknak',
            'Ügyfélkommunikációt gyorsítani akaró cégeknek',
            'Tartalomkészítést vagy belső folyamatokat egyszerűsíteni vágyóknak'].
            map((item, i) =>
            <div key={i} className="flex items-start gap-3 bg-white rounded-2xl border border-soft-border p-4">
                <CheckCircle className="w-5 h-5 text-pulse-orange mt-0.5 shrink-0" />
                <span className="text-graphite">{item}</span>
              </div>
            )}
          </div>
        </div>
      </SectionWrapper>

      {/* Problem */}
      <SectionWrapper alt>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-deep-purple mb-4">A probléma</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A legtöbb cég nem újabb szoftvert akar. Hanem kevesebb kézzel végezhető munkát, gyorsabb folyamatokat és átláthatóbb működést.
          </p>
        </div>
      </SectionWrapper>

      {/* Visual banner */}
      <section className="relative h-56 md:h-72 overflow-hidden">
        <img src={BANNER_IMG} alt="Automatizáció" className="w-full h-full object-cover" />
        <div className="absolute inset-0 flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg, rgba(13,5,23,0.82), rgba(88,28,135,0.75))' }}>
          <div className="text-center px-4">
            <Sparkles className="w-10 h-10 mx-auto mb-3" style={{ color: '#c084fc' }} />
            <p className="text-2xl md:text-4xl font-black text-white mb-2">Automatizálj okosan. Dolgozz kevesebbet.</p>
            <p className="text-white/60 max-w-xl mx-auto text-[15px]">Az AI nem helyettesít - hanem felszabadít. Azt csináld, amihez csak te értesz.</p>
          </div>
        </div>
      </section>

      {/* Areas */}
      <SectionWrapper>
        <SectionHeading title="Lehetséges területek" subtitle="Ahol az AI és az automatizáció valóban segíthet a cégednek." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {areas.map((a, i) =>
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
          className="bg-white rounded-2xl border border-soft-border p-5 hover:shadow-md hover:border-pulse-orange/30 transition-all">
              <a.icon className="w-6 h-6 text-pulse-orange mb-3" />
              <span className="text-sm font-medium text-graphite">{a.text}</span>
            </motion.div>
          )}
        </div>
      </SectionWrapper>

      {/* Process */}
      <SectionWrapper alt>
        <SectionHeading title="Hogyan működik?" subtitle="Átlátható, lépésről lépésre felépített folyamat." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {steps.map((s, i) =>
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
          className="bg-white rounded-2xl border border-soft-border p-6 relative overflow-hidden">
              <span className="text-5xl font-black text-pulse-orange/10 absolute top-2 right-4">{s.num}</span>
              <h3 className="font-bold text-graphite mb-1 relative z-10">{s.title}</h3>
              <p className="text-sm text-muted-foreground relative z-10">{s.desc}</p>
            </motion.div>
          )}
        </div>
      </SectionWrapper>

      {/* FAQ */}
      <FAQSection items={[
      { question: 'Ez tanfolyam vagy szolgáltatás?', answer: 'Az AI automatizáció cégeknek konzultációs és fejlesztési szolgáltatás, nem klasszikus tanfolyam. A cél, hogy a céged működéséhez igazítva térképezzük fel az automatizálási lehetőségeket.' },
      { question: 'Mennyibe kerül?', answer: 'A konzultáció egyedi, az igényektől és a komplexitástól függ. Az első egyeztetés célja, hogy felmérjük, miben és hogyan tudunk segíteni.' },
      { question: 'Milyen méretű cégeknek ajánlott?', answer: 'Elsősorban kis- és középvállalkozásoknak, de egyéni vállalkozóknak is releváns lehet, ha ismétlődő digitális feladataik vannak.' },
      { question: 'Garantálják az eredményt?', answer: 'Nem ígérünk csodát. A fókusz: ésszerű lehetőségek feltérképezése és bevezetési terv készítése.' }]
      } />

      {/* AI felmérés CTA */}
      <section id="form" className="relative py-16 md:py-24 px-4 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0D0517 0%, #2D1060 50%, #1E0D35 100%)' }}>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-25 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #FF7A1A 0%, transparent 70%)', transform: 'translate(30%, -30%)', filter: 'blur(60px)' }} />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-20 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', transform: 'translate(-30%, 30%)', filter: 'blur(50px)' }} />
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-5 border"
          style={{ background: 'rgba(255,122,26,0.15)', borderColor: 'rgba(255,122,26,0.4)' }}>
            <Sparkles className="w-4 h-4 text-pulse-orange" />
            <span className="text-sm font-semibold text-pulse-orange">AI automatizációs felmérés</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-3">AI automatizációs felmérés</h2>
          <p className="text-white/60 text-lg mb-8 leading-relaxed">Töltsd ki a kérdőívet, és megnézzük, milyen folyamatokat érdemes automatizálni a cégedben.</p>
          <Link to="/ai-automatizacio-felmero"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-black text-base transition-all hover:scale-105"
          style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 8px 32px rgba(255,122,26,0.4)' }}>
            <Zap className="w-5 h-5" /> Kitöltöm az AI kérdőívet <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="text-xs text-white/65 mt-4">Ingyenes - kötelezettség nélkül - hamar visszajelzünk</p>
        </div>
      </section>

      <CTASection
        title="Nézzük meg, hol spórolhat időt a céged."
        subtitle="Töltsd ki a kérdőívet, és megnézzük, milyen folyamatokat érdemes automatizálni a cégedben."
        buttons={[
        { label: 'Kitöltöm az AI kérdőívet', to: '/ai-automatizacio-felmero' }]
        } />
      
    </div>);

}