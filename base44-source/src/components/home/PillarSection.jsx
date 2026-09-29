import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Wrench, GraduationCap, HeartHandshake } from 'lucide-react';

const pillars = [
{
  icon: Wrench,
  emoji: '🛠️',
  title: 'Fejlesztünk',
  text: 'Weboldalt és webshopot készítünk WordPress, UNAS, Shoprenter és WooCommerce rendszereken. AI automatizációs megoldásokat is tervezünk és kivitelezünk.',
  cta: 'Megnézem a szolgáltatásokat',
  path: '/szolgaltatasok',
  color: 'border-pulse-orange/30',
  iconColor: 'text-pulse-orange',
  iconBg: 'bg-orange-50'
},
{
  icon: GraduationCap,
  emoji: '🎓',
  title: 'Tanítunk',
  text: 'Google, Canva, AI, okostelefon és webshop tanfolyamok - érthetően, türelmesen, lépésről lépésre. Nem szakzsargonban, hanem emberi nyelven.',
  cta: 'Megnézem a tanfolyamokat',
  path: '/tanfolyamok',
  color: 'border-[#7C3AED]/30',
  iconColor: 'text-[#7C3AED]',
  iconBg: 'bg-purple-50'
},
{
  icon: HeartHandshake,
  emoji: '🤝',
  title: 'Támogatunk',
  text: 'Egyéni konzultáció, adminfelület-betanítás, vállalkozói digitális segítség. Nem hagyunk magadra a rendszerrel.',
  cta: 'Konzultációt kérek',
  path: '/konzultacio',
  color: 'border-emerald-200',
  iconColor: 'text-emerald-600',
  iconBg: 'bg-emerald-50'
}];


export default function PillarSection() {
  return (
    <section className="py-[80px] md:py-[80px] px-4 sm:px-6 lg:px-8 bg-[#FAFAFF]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12">
          
          <p className="text-sm font-bold text-pulse-orange uppercase tracking-widest mb-4">Amit kínálunk</p>
          <h2 className="text-[36px] md:text-[48px] font-black leading-tight flex flex-wrap justify-center gap-x-4 gap-y-1">
            <span className="text-deep-purple">Fejlesztünk.</span>
            <span className="text-graphite">Tanítunk.</span>
            <span style={{ background: 'linear-gradient(90deg, #FF7A1A, #7C3AED)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Támogatunk.</span>
          </h2>
          <p className="text-[17px] text-muted-foreground mt-4 max-w-md mx-auto">3 fő irány, amelyeken keresztül megtalálod a számodra legjobb utat.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((p, i) =>
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className={`bg-white rounded-[16px] border-2 ${p.color} p-8 flex flex-col hover:-translate-y-1 transition-transform duration-300`}
            style={{ boxShadow: '0 4px 24px rgba(124, 58, 237, 0.08)' }}>
            
              <div className={`w-14 h-14 rounded-2xl ${p.iconBg} flex items-center justify-center mb-5`}>
                <span className="text-2xl">{p.emoji}</span>
              </div>
              <h3 className="text-2xl font-black text-[#171226] mb-3">{p.title}</h3>
              <p className="text-[17px] text-graphite/65 leading-[1.7] flex-1 mb-6">{p.text}</p>
              <Link to={p.path}
            className={`inline-flex items-center gap-2 text-sm font-semibold ${p.iconColor} hover:gap-3 transition-all`}>
                {p.cta} <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}