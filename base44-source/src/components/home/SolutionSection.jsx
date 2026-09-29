import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, MessageCircle, Globe, Cpu, ArrowRight } from 'lucide-react';

const pillars = [
  {
    icon: BookOpen,
    title: 'Tanfolyamok',
    desc: 'Lépésről lépésre, érthetően felépített digitális képzések kezdőknek és haladóknak.',
    path: '/tanfolyamok',
    gradient: 'from-pulse-orange to-orange-400',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80',
  },
  {
    icon: MessageCircle,
    title: 'Konzultáció',
    desc: 'Személyre szabott segítség, ahol megbeszéljük, merre érdemes elindulnod.',
    path: '/konzultacio',
    gradient: 'from-deep-purple to-purple-500',
    image: 'https://images.unsplash.com/photo-1560472355-536de3962603?w=600&q=80',
  },
  {
    icon: Globe,
    title: 'Weboldal & webshop',
    desc: 'Modern, működő weboldalak és webshopok tervezése és megvalósítása.',
    path: '/weboldal-keszites',
    gradient: 'from-emerald-500 to-teal-400',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80',
  },
  {
    icon: Cpu,
    title: 'AI & automatizáció',
    desc: 'Érthető AI képzések és ésszerű automatizációs lehetőségek cégeknek.',
    path: '/ai-alapozas',
    gradient: 'from-blue-600 to-cyan-500',
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80',
  },
];

export default function SolutionSection() {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-sm font-bold text-pulse-orange uppercase tracking-widest mb-3">Amit kínálunk</p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <h2>
              <span className="block text-5xl md:text-6xl font-black text-deep-purple leading-tight">
                Fejlesztünk.
              </span>
              <span className="block text-5xl md:text-6xl font-black text-graphite leading-tight">
                Tanítunk.
              </span>
              <span className="block text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pulse-orange to-deep-purple leading-tight">
                Támogatunk.
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-sm md:text-right">
              Négy fő irány, amelyeken keresztül megtalálod a számodra legjobb utat.
            </p>
          </div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((p, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to={p.path} className="block group h-full">
                <div className="bg-white rounded-3xl border border-soft-border overflow-hidden h-full hover:shadow-2xl hover:-translate-y-2 transition-all duration-400">
                  {/* Image */}
                  <div className="h-44 overflow-hidden relative">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className={`absolute inset-0 bg-gradient-to-t ${p.gradient} opacity-40 group-hover:opacity-50 transition-opacity`} />
                    <div className={`absolute top-4 left-4 w-10 h-10 rounded-xl bg-gradient-to-br ${p.gradient} flex items-center justify-center shadow-lg`}>
                      <p.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  {/* Content */}
                  <div className="p-5">
                    <h3 className="text-xl font-bold text-graphite mb-2 group-hover:text-deep-purple transition-colors">{p.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.desc}</p>
                    <span className="text-sm font-semibold text-pulse-orange flex items-center gap-1 group-hover:gap-2 transition-all">
                      Tovább <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}