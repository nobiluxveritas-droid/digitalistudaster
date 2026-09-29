import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, Building2, Cpu, ArrowRight } from 'lucide-react';

const cards = [
  {
    icon: Globe,
    title: 'Google eszközök vállalati oktatása',
    desc: 'Gmail, Drive, Meet, Naptár, Forms - munkatársak betanítása, csoportos képzés is lehetséges.',
    color: '#4285F4',
    path: '/google-tanfolyamok',
  },
  {
    icon: Building2,
    title: 'Céges weboldal és webshop',
    desc: 'Vállalkozásodnak weboldal vagy webshop - adminfelület betanítással és utókövetéssel.',
    color: '#F97316',
    path: '/weboldal-keszites',
  },
  {
    icon: Cpu,
    title: 'AI automatizáció cégeknek',
    desc: 'Audit, folyamattervezés, bevezetés és betanítás - ahol az AI valóban időt és pénzt spórol.',
    color: '#7C3AED',
    path: '/ai-automatizacio-cegeknek',
  },
];

export default function CompanySection() {
  return (
    <section className="py-[80px] px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-sm font-bold text-pulse-orange uppercase tracking-widest mb-3">Cégeknek</p>
          <h2 className="text-[36px] font-black text-[#171226] leading-tight mb-2">
            Komplex digitális megoldások vállalkozásoknak
          </h2>
          <p className="text-[17px] text-graphite/60 max-w-xl">
            Nemcsak egyéneknek segítünk - cégeknek is komplex digitális fejlesztést, oktatást és automatizációt kínálunk.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to={c.path} className="block group h-full">
                <div
                  className="bg-white rounded-[18px] border border-soft-border p-7 h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  style={{ borderTop: `4px solid ${c.color}` }}
                >
                  <c.icon className="w-9 h-9 mb-4" style={{ color: c.color }} />
                  <h3 className="text-lg font-bold text-graphite mb-2">{c.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{c.desc}</p>
                  <span className="text-sm font-semibold text-pulse-orange flex items-center gap-1 group-hover:gap-2 transition-all">
                    Bővebben <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}