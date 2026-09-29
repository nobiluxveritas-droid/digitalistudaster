import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, Palette, Monitor, Smartphone, Cpu, BrainCircuit, Home, ShoppingCart, Briefcase, ArrowRight, Clock, BarChart2 } from 'lucide-react';
import CTAButton from '../shared/CTAButton';

const courses = [
  { title: 'Google-alapok', desc: 'Gmail, Drive, Meet, Naptár – egy helyen, érthetően.', icon: Globe, level: 'Kezdő', duration: '~6 óra', path: '/google-alapok', img: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=500&q=80', colors: { primary: '#3A7BF7', secondary: '#E84D4F' } },
  { title: 'Canva képzések', desc: 'Készíts látványos grafikákat és posztokat könnyedén.', icon: Palette, level: 'Kezdő', duration: '~4 óra', path: '/canva', img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=500&q=80', colors: { primary: '#18BFD6', secondary: '#7D5CFF' } },
  { title: 'Számítógépes alapok', desc: 'Fájlkezelés, beállítások, internet – a magabiztos géphasználat.', icon: Monitor, level: 'Kezdő', duration: '~5 óra', path: '/szamitogepes-alapok', img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500&q=80', colors: { primary: '#1E6FD9', secondary: '#3AA7FF' } },
  { title: 'iOS / Android alapok', desc: 'Legyél magabiztos telefonod használatában.', icon: Smartphone, level: 'Kezdő', duration: '~3 óra', path: '/ios-android', img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500&q=80', colors: { primary: '#1E6FD9', secondary: '#3AA7FF' } },
  { title: 'AI alapozás kezdőknek', desc: 'Érthető bevezetés az AI világába – félelem nélkül.', icon: Cpu, level: 'Kezdő', duration: '~3 óra', path: '/ai-alapozas', img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=500&q=80', colors: { primary: '#6B35D8', secondary: '#9B5CFF' } },
  { title: 'AI a munkában', desc: 'Gyakorlati AI e-mailekhez, szövegekhez és munkafolyamatokhoz.', icon: BrainCircuit, level: 'Haladó', duration: '~4 óra', path: '/ai-a-munkaban', img: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=500&q=80', colors: { primary: '#9B5CFF', secondary: '#6B35D8' } },
  { title: 'AI otthon', desc: 'AI a mindennapokban: receptek, tervezés, szervezés.', icon: Home, level: 'Kezdő', duration: '~3 óra', path: '/ai-otthon', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80', colors: { primary: '#6B35D8', secondary: '#2E145C' } },
  { title: 'Webshopindítás', desc: 'Indítsd el a saját webshopodat lépésről lépésre.', icon: ShoppingCart, level: 'Haladó', duration: '~8 óra', path: '/webshop-kihivas', img: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=500&q=80', colors: { primary: '#160326', secondary: '#FF7A1A' } },
  { title: 'Vállalkozói digitális alapok', desc: 'A legfontosabb digitális készségek vállalkozóknak.', icon: Briefcase, level: 'Kezdő', duration: '~5 óra', path: '/vallalkozoi-digitalis-alapok', img: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=500&q=80', colors: { primary: '#24517F', secondary: '#D7B66A' } },
];

const levelColor = { Kezdő: 'bg-emerald-100 text-emerald-700', Haladó: 'bg-blue-100 text-blue-700' };

export default function FeaturedCoursesSection() {
  const [showAll, setShowAll] = useState(false);
  const displayed = showAll ? courses : courses.slice(0, 6);

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-sandstone overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-sm font-bold text-pulse-orange uppercase tracking-widest mb-3">Tanfolyamok</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2>
              <span className="block text-4xl md:text-5xl font-black text-deep-purple leading-tight">
                Válaszd ki,
              </span>
              <span className="block text-2xl md:text-3xl font-light text-muted-foreground mt-1">
                miben szeretnél fejlődni.
              </span>
            </h2>
            <CTAButton to="/tanfolyamok" variant="outline">Összes tanfolyam</CTAButton>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((c, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
            >
              <Link to={c.path} className="block group h-full">
                <div className="bg-white rounded-3xl border border-soft-border overflow-hidden h-full hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                  <div className="h-1" style={{ background: `linear-gradient(90deg, ${c.colors.primary}, ${c.colors.secondary})` }} />
                  <div className="h-40 overflow-hidden relative">
                    <img src={c.img} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-gradient-to-t from-graphite/50 to-transparent" />
                    <div className={`absolute top-3 right-3 text-xs font-bold px-3 py-1 rounded-full ${levelColor[c.level]}`}>
                      {c.level}
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-graphite mb-2 group-hover:text-deep-purple transition-colors">{c.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{c.desc}</p>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock className="w-3.5 h-3.5" /> {c.duration}
                      </span>
                      <button className="px-3 py-2 rounded-lg text-white font-semibold text-sm flex items-center gap-1 transition-all hover:brightness-110"
                        style={{ background: `linear-gradient(90deg, ${c.colors.primary}, ${c.colors.secondary})` }}>
                        Részletek <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {!showAll && courses.length > 6 && (
          <div className="text-center mt-10">
            <button onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border-2 border-soft-border bg-white text-graphite font-semibold hover:border-pulse-orange hover:text-pulse-orange transition-all">
              További {courses.length - 6} tanfolyam
            </button>
          </div>
        )}
      </div>
    </section>
  );
}