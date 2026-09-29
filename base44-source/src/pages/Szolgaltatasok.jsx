import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, ShoppingCart, Cpu, MessageCircle, Megaphone } from 'lucide-react';
import CTASection from '../components/shared/CTASection';
import ParallaxHeroBackground from '../components/shared/ParallaxHeroBackground';

const services = [
{
  icon: Globe,
  title: 'Weboldal készítés',
  subtitle: 'Nem csak elkészítjük - meg is tanítjuk kezelni.',
  desc: 'Egyedi arculatú, mobilra optimalizált weboldalak WordPress, Wix és AI-alapú platformokon. Az átadás után végigvezetünk az admin felületen, amíg magabiztos nem leszel.',
  image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80',
  path: '/weboldal-keszites',
  cta: 'Ajánlatot kérek',
  color: '#7C3AED',
  badge: "249 000 Ft-t\xF3l"
},
{
  icon: ShoppingCart,
  title: 'Webshop készítés',
  subtitle: 'Nem csak megkapod - érteni is fogod.',
  desc: 'UNAS, Shoprenter vagy WooCommerce alapú webshopok felépítése és teljes betanítás - termékfeltöltéstől a rendeléskezelésig.',
  image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
  path: '/webshop-keszites',
  cta: 'Ajánlatot kérek',
  color: '#F97316',
  badge: "299 000 Ft-t\xF3l"
},
{
  icon: Cpu,
  title: 'AI automatizáció cégeknek',
  subtitle: 'Ott, ahol valóban időt spórol.',
  desc: 'Feltérképezzük, hol lehet az AI-t és az automatizációt ésszerűen beépíteni a mindennapi működésbe - túlzás és varázsígéretek nélkül.',
  image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80',
  path: '/ai-automatizacio-cegeknek',
  cta: 'Konzultációt kérek',
  color: '#0EA5E9',
  badge: 'Prémium'
},
{
  icon: MessageCircle,
  title: 'Digitális konzultáció',
  subtitle: 'Nem tudod, merre indulj? Beszéljük át.',
  desc: '1:1 személyes online konzultáció - tanfolyamok, AI, weboldal, vállalkozói jelenlét. Konkrét következő lépésekkel zárul.',
  image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80',
  path: '/konzultacio',
  cta: 'Időpontot foglalok',
  color: '#22C55E',
  badge: 'Ingyenes első alkalom'
},
{
  icon: Megaphone,
  title: 'Marketing csomagok',
  subtitle: 'Nem csak hirdetést kapsz, hanem rendszert.',
  desc: 'Havi marketing keretek vállalkozásoknak - egyedi stratégia alapján osztjuk szét a hirdetési költést, kampánykezelést, kreatívgyártást és automatizációt.',
  image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
  path: '/marketing-csomagok',
  cta: 'Csomagokat megnézem',
  color: '#a855f7',
  badge: '99 000 Ft-tól / hó'
}];


export default function Szolgaltatasok() {
  useEffect(() => {
    document.title = 'Szolgáltatások | Digitális TudásTér';
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28 px-4"
      style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <ParallaxHeroBackground
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80"
          speed={0.06}
          imgStyle={{ opacity: 0.10 }} />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 border"
          style={{ background: 'rgba(249,115,22,0.15)', borderColor: 'rgba(249,115,22,0.4)' }}>
            <span className="text-sm font-semibold text-pulse-orange">Digitális TudásTér</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-black text-white leading-tight mb-5">
            Digitális{' '}
            <span style={{ background: 'linear-gradient(90deg, #F97316, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              szolgáltatások
            </span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto">
            Weboldaltól az AI automatizációig - érthetően, emberien, a te igényeidre szabva.
          </motion.p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="py-16 md:py-24 px-4" style={{ background: '#FAFAFF' }}>
        <div className="max-w-6xl mx-auto space-y-8">
          {services.map((s, i) =>
          <motion.div key={i}
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ delay: i * 0.07 }}
          className={`grid md:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 ${i % 2 === 1 ? 'md:[&>*:first-child]:order-last' : ''}`}
          style={{ border: '1px solid #E8DED3' }}>
              {/* Image */}
              <div className="relative h-64 md:h-auto min-h-[280px]">
                <img src={s.image} alt={s.title}
              className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{
                background: i % 2 === 1 ?
                `linear-gradient(to left, rgba(13,5,23,0.7) 0%, transparent 60%)` :
                `linear-gradient(to right, rgba(13,5,23,0.7) 0%, transparent 60%)`
              }} />
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white"
                style={{ background: s.color }}>
                    {s.badge}
                  </span>
                </div>
              </div>
              {/* Content */}
              <div className="bg-white px-8 md:px-12 py-10 flex flex-col justify-center">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: s.color + '18' }}>
                  <s.icon className="w-6 h-6" style={{ color: s.color }} />
                </div>
                <h2 className="text-2xl md:text-3xl font-black text-graphite mb-1">{s.title}</h2>
                <p className="font-semibold mb-3" style={{ color: s.color }}>{s.subtitle}</p>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{s.desc}</p>
                <Link to={s.path}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-bold text-sm w-fit transition-all hover:scale-105"
              style={{ background: s.color, boxShadow: `0 6px 24px ${s.color}40` }}>
                  {s.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <CTASection
        title="Nem tudod, melyik illik hozzád?"
        subtitle="Foglalj egy ingyenes konzultációt - együtt kiderítjük, mi a következő logikus lépés."
        buttons={[
        { label: 'Konzultációt kérek', to: '/konzultacio' },
        { label: 'Kapcsolatfelvétel', to: '/kapcsolat' }]
        } />
      
    </div>);

}