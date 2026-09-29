import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Map, Settings, ArrowRight, Sparkles } from 'lucide-react';

const items = [
{ icon: Search, emoji: '🔍', title: 'Audit', text: "Megvizsg\xE1ljuk,\nhol automatiz\xE1lhat\xF3 a munk\xE1d" },
{ icon: Map, emoji: '🗺️', title: 'Rendszertervezés', text: 'Megmutatjuk, milyen AI-megoldás illik a cégedhez' },
{ icon: Settings, emoji: '⚙️', title: 'Kivitelezés', text: 'Bevezetjük, beállítjuk, betanítjuk' }];


export default function AIHighlightSection() {
  return (
    <section className="py-[80px] px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0D0517 0%, #2D1060 45%, #1E0D35 100%)' }}>
      {/* Background decoration - premium blurred blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-30 pointer-events-none"
      style={{ background: 'radial-gradient(circle, #FF7A1A 0%, transparent 70%)', transform: 'translate(30%, -30%)', filter: 'blur(60px)' }} />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-25 pointer-events-none"
      style={{ background: 'radial-gradient(circle, #7C3AED 0%, transparent 70%)', transform: 'translate(-30%, 30%)', filter: 'blur(60px)' }} />
      <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] rounded-full opacity-10 pointer-events-none"
      style={{ background: 'radial-gradient(circle, #0EA5E9 0%, transparent 70%)', transform: 'translate(-50%, -50%)', filter: 'blur(70px)' }} />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
          style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.4)' }}>
            <Sparkles className="w-4 h-4 text-pulse-orange" />
            <span className="text-sm font-bold text-pulse-orange uppercase tracking-widest">Prémium szolgáltatás</span>
          </div>
          <h2 className="text-[36px] md:text-5xl font-black text-white leading-tight mb-4">
            AI automatizáció{' '}
            <span style={{ background: 'linear-gradient(90deg, #F97316, #a855f7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              cégeknek
            </span>
          </h2>
          <p className="text-lg md:text-xl text-white/65 leading-[1.7] max-w-2xl mx-auto">
            Nem az a kérdés, hogy kell-e AI a cégedbe. Hanem az, hogy hol veszítesz most időt, pénzt és figyelmet feleslegesen.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {items.map((item, i) =>
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="rounded-2xl p-7 text-center transition-all hover:scale-[1.03]"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)' }}>
            
              <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 8px 24px rgba(255,122,26,0.3)' }}>
                <item.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
              <p className="text-white/60 leading-[1.7] text-[15px]">{item.text}</p>
            </motion.div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-center gap-4">
          
          <Link to="/ai-automatizacio-felmero"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 text-white font-bold rounded-xl transition-all hover:scale-105 text-[15px]"
          style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 8px 32px rgba(255,122,26,0.4)' }}>
            AI felmérést kérek <ArrowRight className="w-5 h-5" />
          </Link>
          <Link to="/ai-automatizacio-cegeknek"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 text-white/80 hover:text-white font-semibold rounded-xl transition-all text-[15px]"
          style={{ border: '1px solid rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.07)' }}>
            Megnézem, mire való
          </Link>
        </motion.div>
      </div>
    </section>);

}