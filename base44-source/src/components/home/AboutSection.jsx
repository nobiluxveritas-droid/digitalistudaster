import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const advantages = [
  'Nem informatikai szaknyelven magyaráz',
  'Gyakorlati, azonnal használható tudást ad',
  'Kezdőknek is érthető, vállalkozóknak is hasznos',
  'AI témákban óvatos, érthető és gyakorlati szemléletet képvisel',
  'Tanulásból akár konkrét megvalósításba is tovább lehet lépni',
  'Nem hype-ot árul, hanem valódi digitális segítséget',
];

export default function AboutSection() {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-graphite overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm font-bold text-pulse-orange uppercase tracking-widest mb-4">Rólam</p>
            <h2 className="mb-6">
              <span className="block text-5xl md:text-6xl font-black text-white leading-tight">
                Bartos
              </span>
              <span className="block text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pulse-orange to-orange-300 leading-tight">
                Balázs
              </span>
              <span className="block text-xl md:text-2xl font-light text-white/60 mt-2">
                vagyok.
              </span>
            </h2>
            <p className="text-lg text-white/70 leading-relaxed mb-8 max-w-xl">
              Évek óta vállalkozások online jelenlétével, weboldalakkal, webshopokkal, tartalommal és digitális rendszerekkel foglalkozom. A Digitális TudásTér azért jött létre, hogy ezt a gyakorlati tudást érthető, tanulható formában adjam tovább.
            </p>
            <Link to="/rolam"
              className="inline-flex items-center gap-2 px-8 py-4 bg-pulse-orange hover:bg-pulse-orange/90 text-white font-bold rounded-2xl transition-all duration-300 shadow-lg shadow-pulse-orange/30 text-base">
              Ismerj meg közelebbről <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          {/* Right: image + checklist */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* Image */}
            <div className="relative mb-8">
              <div className="absolute -top-6 -left-6 w-48 h-48 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)', zIndex: 0 }} />
              <div className="relative z-10" style={{ borderRadius: '20px', transform: 'rotate(2deg)', boxShadow: '8px 12px 40px rgba(249, 115, 22, 0.4)' }}>
                <img
                  src="https://media.base44.com/images/public/69fafd4eb57d3861ab537352/75d270b50_ChatGPTImage2026maj1922_51_34.png"
                  alt="Bartos Balázs"
                  className="w-full object-contain"
                  style={{ borderRadius: '20px', minHeight: '420px', maxHeight: '520px', display: 'block' }}
                />
              </div>
            </div>

            {/* Checklist */}
            <div className="grid sm:grid-cols-2 gap-3">
              {advantages.map((a, i) => (
                <motion.div key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-start gap-3 bg-white/8 border border-white/10 rounded-2xl p-4"
                >
                  <CheckCircle className="w-5 h-5 text-pulse-orange mt-0.5 shrink-0" />
                  <span className="text-white/80 text-sm">{a}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}