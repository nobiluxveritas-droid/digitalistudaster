import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    id: 1,
    name: 'BudapestVirágküldés24',
    url: 'https://www.budapestviragkuldes24.hu',
    category: 'Virágküldő webshop',
    categoryColor: '#e91e8c',
    desc: 'Egy érzelmekre építő, látványos virágküldő webshop, ahol a termékek szépsége és az egyszerű vásárlási útvonal volt a középpontban. A cél az volt, hogy a látogató gyorsan megtalálja az alkalomhoz illő virágot, és magabiztosan tudjon rendelni.',
    highlight: 'Ezt a projektet különösen jó volt építeni, mert a virágok eleve viszik magukkal azt a vizuális világot, amit egy webshopban öröm megmutatni.',
    placeholder: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/810be64d9_Kepernyofoto2026-06-12-31020.png',
  },
  {
    id: 2,
    name: 'PaGaDesign',
    url: 'https://www.pagadesign.hu',
    category: 'Kézműves ékszer webshop',
    categoryColor: '#b45fc1',
    desc: 'Egy egyedi, kézzel készített ékszerekre épülő webshop, ahol fontos volt, hogy a termékek személyessége és alkotói világa online is átjöjjön. A cél egy barátságos, nőies, mégis jól kezelhető webshop kialakítása volt.',
    highlight: 'Ebben a munkában az volt a legjobb, hogy a webshop nemcsak termékeket mutat be, hanem egy alkotói világot is.',
    placeholder: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/084c21b6d_Kepernyofoto2026-06-12-31131.png',
  },
  {
    id: 3,
    name: 'R.A.I.',
    url: 'https://www.rai.hu',
    category: 'Oktatási és szervezeti weboldal',
    categoryColor: '#1565C0',
    desc: 'Egy összetettebb, sok tartalmat, tanfolyamot, információt és webshopfunkciót kezelő oldal, ahol a legnagyobb kihívás az átláthatóság és a méltó arculat megteremtése volt.',
    highlight: 'Ez az egyik legösszetettebb projekt, ahol tényleg sok apró részletből állt össze a végén egy használhatóbb és szebb rendszer.',
    placeholder: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/2950077fa_Kepernyofoto2026-06-12-31155.png',
  },
  {
    id: 4,
    name: 'H-T',
    url: 'https://www.h-t.hu',
    category: 'Higiéniai és tisztítószer webshop',
    categoryColor: '#E65100',
    desc: 'Egy praktikus, termékközpontú webshop, ahol a fő cél az egyszerű kereshetőség, a kategóriák átláthatósága és a vásárlási folyamat támogatása volt.',
    highlight: 'Ebben a projektben az volt az izgalmas, hogy egy nagyon gyakorlatias termékkört kellett online is rendezetté és könnyen vásárolhatóvá tenni.',
    placeholder: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/7c85d3fd8_Kepernyofoto2026-06-12-31226.png',
  },
  {
    id: 5,
    name: 'Roland Toys',
    url: 'https://www.roland-toys.eu',
    category: 'Könyves webshop',
    categoryColor: '#e53935',
    desc: 'Egy könyves webshop, ahol a gyerekkönyvek, foglalkoztatók és ismeretterjesztő kiadványok könnyű böngészhetősége kapott főszerepet.',
    highlight: 'A könyves projektekben mindig van valami szerethető: itt nem csak termékek vannak, hanem történetek, tanulás és gyerekeknek szóló élmények.',
    placeholder: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/593566e43_Kepernyofoto2026-06-12-31659.png',
  },
  {
    id: 6,
    name: '7S Hair',
    url: 'https://www.7shair.com',
    category: 'Fodrászkellék és szalonberendezés webshop',
    categoryColor: '#B8860B',
    desc: 'Egy fodrászati termékekre, hajápolásra és szalonberendezésekre épülő webshop, ahol a professzionális megjelenés és a termékkategóriák logikus felépítése volt a cél.',
    highlight: 'Ebben a projektben jó volt, hogy a szépségipari világ látványos termékeit egy rendezett, kereskedelmileg működő rendszerbe lehetett pakolni.',
    placeholder: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/aa4e5959f_Kepernyofoto2026-06-12-31333.png',
  },
  {
    id: 7,
    name: 'HomokképShop',
    url: 'https://homokkepshop.hu',
    category: 'Kreatív gyerekjáték webshop',
    categoryColor: '#2196F3',
    desc: 'Egy vidám, családbarát webshop, ahol a kreativitás, a gyerekek fejlődése és az alkotás öröme került előtérbe.',
    highlight: 'Ez a projekt azért volt szerethető, mert eleve játékos, színes és alkotós világból indultunk ki - ilyenből öröm weboldalt építeni.',
    placeholder: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/f455c53b7_Kepernyofoto2026-06-12-31408.png',
  },
  {
    id: 8,
    name: 'higiM.hu',
    url: 'https://www.higim.hu',
    category: 'Higiéniai termékek webshop',
    categoryColor: '#00838F',
    desc: 'Egy higiéniai és tisztítószer termékekre épülő webshop, ahol a cél a bizalomépítés, az átlátható termékbemutatás és a praktikus vásárlási élmény volt.',
    highlight: 'Ebben a projektben az volt a jó kihívás, hogy a tisztaságot és rendezettséget vizuálisan is meg kellett jeleníteni.',
    placeholder: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/9fd1fe8fa_Kepernyofoto2026-06-12-31447.png',
  },
  {
    id: 9,
    name: 'Francy',
    url: 'https://www.francy.hu',
    category: 'Parfüm webshop',
    categoryColor: '#9333EA',
    desc: 'Egy illatokra és hangulatokra épülő webshop, ahol a termékek mögötti érzés, stílus és életérzés bemutatása legalább olyan fontos, mint maga a vásárlási folyamat.',
    highlight: 'Ez a projekt különösen izgalmas, mert egy parfümöt online nem lehet megszagolni - ezért a szövegnek, a képeknek és a hangulatnak kell elvégeznie a varázslat egy részét.',
    placeholder: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=800&q=80',
  },
];

function BrowserMockup({ src, alt, url }) {
  return (
    <div className="rounded-2xl overflow-hidden shadow-2xl"
      style={{ border: '1px solid rgba(255,255,255,0.15)' }}>
      {/* Browser bar */}
      <div className="flex items-center gap-2 px-4 py-3"
        style={{ background: 'rgba(30,13,53,0.95)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
          <div className="w-3 h-3 rounded-full bg-green-400/80" />
        </div>
        <div className="flex-1 mx-3">
          <div className="bg-white/12 rounded-lg px-3 py-1 text-xs text-white/70 truncate font-mono">
            {url}
          </div>
        </div>
      </div>
      {/* Screenshot */}
      <div className="relative overflow-hidden" style={{ aspectRatio: '16/10' }}>
        <img src={src} alt={alt}
          className="w-full h-full object-cover object-top"
          onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
        />
        <div className="absolute inset-0 items-center justify-center"
          style={{ display: 'none', background: 'linear-gradient(135deg, #1E0D35, #3B1E54)' }}>
          <div className="text-center">
            <div className="text-4xl mb-3">🌐</div>
            <p className="text-white/60 text-sm">{alt}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Referenciak() {
  useEffect(() => {
    document.title = 'Referenciák | Digitális TudásTér';
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden py-20 md:py-32 px-4"
        style={{ background: 'linear-gradient(160deg, #0D0517 0%, #2D1060 50%, #1E0D35 100%)' }}>
        {/* Floating decorative blobs */}
        <div className="absolute top-10 left-1/4 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)' }} />
        <div className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.12) 0%, transparent 70%)' }} />

        {/* Floating card decorations */}
        <motion.div
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-16 right-8 md:right-24 hidden md:block"
          style={{ background: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '16px', padding: '12px 20px' }}
        >
          <div className="text-white/70 text-xs font-medium">🛒 Webshop</div>
        </motion.div>
        <motion.div
          animate={{ y: [6, -6, 6] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-20 left-8 md:left-24 hidden md:block"
          style={{ background: 'rgba(255,255,255,0.07)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '16px', padding: '12px 20px' }}
        >
          <div className="text-white/70 text-xs font-medium">🌐 Weboldal</div>
        </motion.div>

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 border"
            style={{ background: 'rgba(249,115,22,0.15)', borderColor: 'rgba(249,115,22,0.4)' }}>
            <span className="text-sm font-semibold" style={{ color: '#fb923c' }}>9 elkészült projekt</span>
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
            Referenciák
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/65 leading-relaxed max-w-2xl mx-auto">
            Minden projekt más történet. Van, ahol egy régi webshop kapott új lendületet, van, ahol egy teljesen új ötletből építettünk működő online rendszert. A közös pont: szerethető, átlátható, használható digitális jelenlét.
          </motion.p>
        </div>
      </section>

      {/* Projects */}
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 space-y-24 md:space-y-32">
        {projects.map((p, i) => {
          const isEven = i % 2 === 0;
          return (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className={`grid md:grid-cols-2 gap-10 md:gap-16 items-center ${!isEven ? 'md:[&>*:first-child]:order-2' : ''}`}
            >
              {/* Image */}
              <motion.div
                whileHover={{ scale: 1.02, y: -4 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                <div className="absolute -inset-4 rounded-3xl pointer-events-none"
                  style={{ background: `radial-gradient(circle at center, ${p.categoryColor}22 0%, transparent 70%)` }} />
                <BrowserMockup src={p.placeholder} alt={p.name} url={p.url} />
              </motion.div>

              {/* Text */}
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-full text-white mb-4"
                  style={{ background: p.categoryColor }}>
                  {p.category}
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-graphite mb-4">{p.name}</h2>
                <p className="text-muted-foreground leading-relaxed mb-5">{p.desc}</p>

                {/* Highlight quote */}
                <div className="rounded-2xl px-5 py-4 mb-6"
                  style={{ background: 'linear-gradient(135deg, #FFF7F0, #FFF9F3)', border: '1px solid #FFE4CC' }}>
                  <p className="text-sm text-graphite/80 leading-relaxed italic">
                    💬 {p.highlight}
                  </p>
                </div>

                <a href={p.url} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-bold transition-all hover:scale-[1.03] hover:shadow-lg"
                  style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 4px 20px rgba(255,122,26,0.3)' }}>
                  Weboldal megnyitása <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Final CTA */}
      <section className="py-20 md:py-28 px-4"
        style={{ background: 'linear-gradient(160deg, #0D0517 0%, #2D1060 50%, #1E0D35 100%)' }}>
        <div className="max-w-2xl mx-auto text-center">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-3xl md:text-4xl font-black text-white mb-5">
            A következő referencia akár a te oldalad is lehet
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="text-white/65 text-lg mb-8 leading-relaxed">
            Ha szeretnél egy modern, átlátható, jól használható weboldalt vagy webshopot, nézzük meg együtt, hogyan lehet az ötletedből működő online jelenlét.
          </motion.p>
          <Link to="/szolgaltatasok"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-bold text-base transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 8px 32px rgba(255,122,26,0.4)' }}>
            Szeretnék weboldalt vagy webshopot <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}