import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight } from 'lucide-react';

const items = [
  { name: 'BudapestVirágküldés24', url: 'https://www.budapestviragkuldes24.hu', category: 'Virágküldő webshop', color: '#e91e8c', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/810be64d9_Kepernyofoto2026-06-12-31020.png' },
  { name: 'PaGaDesign', url: 'https://www.pagadesign.hu', category: 'Ékszer webshop', color: '#b45fc1', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/084c21b6d_Kepernyofoto2026-06-12-31131.png' },
  { name: 'R.A.I.', url: 'https://www.rai.hu', category: 'Oktatási weboldal', color: '#1565C0', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/2950077fa_Kepernyofoto2026-06-12-31155.png' },
  { name: 'H-T', url: 'https://www.h-t.hu', category: 'Higiéniai webshop', color: '#E65100', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/7c85d3fd8_Kepernyofoto2026-06-12-31226.png' },
  { name: 'Roland Toys', url: 'https://www.roland-toys.eu', category: 'Könyves webshop', color: '#e53935', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/593566e43_Kepernyofoto2026-06-12-31659.png' },
  { name: '7S Hair', url: 'https://www.7shair.com', category: 'Szalonkellék webshop', color: '#B8860B', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/aa4e5959f_Kepernyofoto2026-06-12-31333.png' },
  { name: 'HomokképShop', url: 'https://homokkepshop.hu', category: 'Gyerekjáték webshop', color: '#2196F3', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/f455c53b7_Kepernyofoto2026-06-12-31408.png' },
  { name: 'higiM.hu', url: 'https://www.higim.hu', category: 'Higiéniai webshop', color: '#00838F', img: 'https://media.base44.com/images/public/69fafd4eb57d3861ab537352/9fd1fe8fa_Kepernyofoto2026-06-12-31447.png' },
  { name: 'Francy', url: 'https://www.francy.hu', category: 'Parfüm webshop', color: '#9333EA', img: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80' },
];

// Duplicate for seamless infinite scroll
const doubled = [...items, ...items];

function ReferenceCard({ item }) {
  return (
    <motion.a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.04, y: -6 }}
      transition={{ duration: 0.25 }}
      className="group relative shrink-0 w-72 rounded-2xl overflow-hidden cursor-pointer"
      style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.18)', border: '1px solid rgba(255,255,255,0.1)' }}
    >
      {/* Browser mockup bar */}
      <div className="flex items-center gap-1.5 px-3 py-2.5"
        style={{ background: 'rgba(20,10,40,0.97)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
        <div className="flex-1 mx-2">
          <div className="bg-white/12 rounded px-2 py-0.5 text-[10px] text-white/65 truncate font-mono">
            {item.url.replace('https://www.', '').replace('https://', '')}
          </div>
        </div>
      </div>
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img src={item.img} alt={item.name}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 transition-opacity duration-300"
          style={{ background: 'linear-gradient(to bottom, transparent 40%, rgba(13,5,23,0.7))' }} />
        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'rgba(13,5,23,0.55)', backdropFilter: 'blur(2px)' }}>
          <span className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 4px 16px rgba(255,122,26,0.5)' }}>
            Megnézem <ExternalLink className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
      {/* Info */}
      <div className="px-4 py-3" style={{ background: 'rgba(20,10,40,0.97)' }}>
        <h3 className="font-bold text-white text-sm mb-1">{item.name}</h3>
        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full text-white"
          style={{ background: item.color + 'cc' }}>
          {item.category}
        </span>
      </div>
    </motion.a>
  );
}

export default function ReferencesSection() {
  return (
    <section className="py-16 md:py-24 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FAFAFF 0%, #F3F0FF 100%)' }}>
      <div className="max-w-7xl mx-auto px-4 mb-10 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 mb-4 text-xs font-semibold"
            style={{ background: 'rgba(124,58,237,0.1)', color: '#7C3AED', border: '1px solid rgba(124,58,237,0.2)' }}>
            ✦ Elkészült projektek
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-graphite mb-3">
            Referenciák, amelyek már{' '}
            <span style={{ background: 'linear-gradient(90deg, #FF7A1A, #7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              életre keltek
            </span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Weboldalak és webshopok, ahol az ötletből működő, szerethető online jelenlét lett.
          </p>
        </motion.div>
      </div>

      {/* Marquee carousel */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #FAFAFF, transparent)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #F3F0FF, transparent)' }} />

        <motion.div
          className="flex gap-5 px-4"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          style={{ width: 'max-content' }}
        >
          {doubled.map((item, i) => (
            <ReferenceCard key={`${item.name}-${i}`} item={item} />
          ))}
        </motion.div>
      </div>

      {/* CTA */}
      <div className="text-center mt-10">
        <Link to="/referenciak"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm transition-all hover:scale-[1.03]"
          style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', color: '#fff', boxShadow: '0 4px 20px rgba(255,122,26,0.3)' }}>
          Összes referencia megtekintése <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}