import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, BrainCircuit, Home, Building2, ArrowRight, Crown } from 'lucide-react';

const aiCards = [
  {
    icon: Cpu,
    title: 'AI alapozás kezdőknek',
    desc: 'Érthető bevezetés azoknak, akik szeretnék megérteni, mire jó az AI.',
    path: '/ai-alapozas',
    img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=500&q=80',
    premium: false,
  },
  {
    icon: BrainCircuit,
    title: 'AI a munkában',
    desc: 'Gyakorlati AI használat e-mailekhez, szövegekhez és munkafolyamatokhoz.',
    path: '/ai-a-munkaban',
    img: 'https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=500&q=80',
    premium: false,
  },
  {
    icon: Home,
    title: 'AI otthon',
    desc: 'AI a mindennapokban: receptek, tervezés, tanulás és otthoni szervezés.',
    path: '/ai-otthon',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80',
    premium: false,
  },
  {
    icon: Building2,
    title: 'AI automatizáció cégeknek',
    desc: 'Üzleti lehetőség cégeknek: folyamatok áttekintése és AI-alapú fejlesztés.',
    path: '/ai-automatizacio-cegeknek',
    img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80',
    premium: true,
  },
];

export default function AISection() {
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-sm font-bold text-pulse-orange uppercase tracking-widest mb-3">AI képzések</p>
          <h2>
            <span className="block text-4xl md:text-5xl font-black text-deep-purple leading-tight">
              AI érthetően –
            </span>
            <span className="block text-xl md:text-2xl font-light text-muted-foreground mt-1">
              otthonra, munkába és vállalkozásoknak.
            </span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {aiCards.map((card, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to={card.path} className="block group h-full">
                <div className={`rounded-3xl overflow-hidden border h-full flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  card.premium ? 'border-deep-purple/30' : 'border-soft-border'
                }`}>
                  <div className="h-44 overflow-hidden relative">
                    <img src={card.img} alt={card.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className={`absolute inset-0 ${card.premium ? 'bg-gradient-to-t from-deep-purple/90 via-deep-purple/40 to-transparent' : 'bg-gradient-to-t from-graphite/60 to-transparent'}`} />
                    {card.premium && (
                      <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-pulse-orange rounded-full px-3 py-1">
                        <Crown className="w-3 h-3 text-white" />
                        <span className="text-xs font-bold text-white">Prémium</span>
                      </div>
                    )}
                    <div className={`absolute bottom-3 left-3 w-9 h-9 rounded-xl flex items-center justify-center ${card.premium ? 'bg-white/20 backdrop-blur-sm' : 'bg-white/20 backdrop-blur-sm'}`}>
                      <card.icon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                  <div className={`p-5 flex-1 flex flex-col ${card.premium ? 'bg-gradient-to-br from-deep-purple to-graphite' : 'bg-white'}`}>
                    <h3 className={`font-bold text-lg mb-2 group-hover:text-pulse-orange transition-colors ${card.premium ? 'text-white' : 'text-graphite'}`}>
                      {card.title}
                    </h3>
                    <p className={`text-sm leading-relaxed flex-1 mb-4 ${card.premium ? 'text-white/70' : 'text-muted-foreground'}`}>
                      {card.desc}
                    </p>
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