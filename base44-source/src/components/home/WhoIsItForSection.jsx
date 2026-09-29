import React from 'react';
import { motion } from 'framer-motion';

const groups = [
  { emoji: '🙋', title: 'Teljesen kezdők', text: 'Még a digitális alapoknál tartasz? Türelmesen, lépésről lépésre segítünk.', borderColor: '#7C3AED' },
  { emoji: '🔄', title: 'Újrakezdők', text: 'Lemaradtál? Bizonytalannak érzed magad az új rendszerekben? Rendbe tesszük.', borderColor: '#A855F7' },
  { emoji: '👴', title: 'Idősebb felhasználók', text: 'Telefon, Gmail, Google Drive, videóhívás - végre magabiztosan.', borderColor: '#6366F1' },
  { emoji: '🏪', title: 'Kisvállalkozók', text: 'Weboldal, webshop, Canva, Google, AI - egy helyen, érthetően.', borderColor: '#F97316' },
  { emoji: '🚀', title: 'Induló vállalkozók', text: 'Most építed a digitális jelenlétedet? Segítünk az elejétől.', borderColor: '#FB923C' },
  { emoji: '🎨', title: 'Alkotók, kézművesek', text: 'Jó vagy abban, amit csinálsz. Mi segítünk megmutatni a neten.', borderColor: '#EC4899' },
  { emoji: '🛒', title: 'Webshopot indítók', text: 'Nem csak a webshopot készítjük el - az adminfelületet is megtanítjuk.', borderColor: '#14B8A6' },
  { emoji: '🤖', title: 'AI-ban gondolkodó cégek', text: 'Weboldal, webshop, Google eszközök oktatása, AI automatizáció, rendszertervezés - cégeknek komplex digitális megoldások.', borderColor: '#8B5CF6' },
];

export default function WhoIsItForSection() {
  return (
    <section className="py-[80px] px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-sm font-bold text-pulse-orange uppercase tracking-widest mb-3">Célcsoportok</p>
          <h2 className="text-[36px] font-black text-[#171226] leading-tight mb-2">
            Kinek szól a Digitális TudásTér?
          </h2>
          <p className="text-[17px] text-graphite/60 leading-[1.7] max-w-xl">
            Ha az alábbi csoportok valamelyikébe tartozol, jó helyen jársz.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {groups.map((g, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="bg-[#FAFAFF] rounded-[16px] border border-soft-border p-7 transition-all duration-300 cursor-default"
              style={{
                borderTop: `4px solid ${g.borderColor}`,
                boxShadow: '0 6px 28px rgba(124, 58, 237, 0.13)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 36px rgba(124, 58, 237, 0.22)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 6px 28px rgba(124, 58, 237, 0.13)';
              }}
            >
              <div className="text-3xl mb-3">{g.emoji}</div>
              <h3 className="text-base font-bold text-[#171226] mb-2 leading-tight">{g.title}</h3>
              <p className="text-sm text-graphite/60 leading-[1.6]">{g.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}