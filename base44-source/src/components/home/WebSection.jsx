import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, ShoppingCart, FileText, Megaphone, RefreshCw, ArrowRight } from 'lucide-react';
import SectionWrapper from '../shared/SectionWrapper';
import SectionHeading from '../shared/SectionHeading';

const services = [
  { icon: Globe, title: 'Bemutatkozó weboldal', desc: 'Egyszerű, elegáns weboldal, ami bemutatja, mit kínálsz.', gradient: 'from-orange-50 to-amber-50/60', iconBg: 'from-orange-400 to-amber-500', hoverBorder: 'hover:border-orange-300' },
  { icon: FileText, title: 'Szolgáltatói weboldal', desc: 'Részletes szolgáltatás-bemutató, ami bizalmat épít.', gradient: 'from-sky-50 to-blue-50/60', iconBg: 'from-sky-400 to-blue-500', hoverBorder: 'hover:border-sky-300' },
  { icon: ShoppingCart, title: 'Webshopindítás', desc: 'Online áruház, amivel elindulhatsz az értékesítésben.', gradient: 'from-purple-50 to-violet-50/60', iconBg: 'from-purple-400 to-indigo-500', hoverBorder: 'hover:border-purple-300' },
  { icon: Megaphone, title: 'Landing page kampányhoz', desc: 'Konverzióra optimalizált egyoldalas kampányfelület.', gradient: 'from-rose-50 to-pink-50/60', iconBg: 'from-rose-400 to-pink-500', hoverBorder: 'hover:border-rose-300' },
  { icon: RefreshCw, title: 'Weboldal / webshop felújítás', desc: 'Meglévő oldalad korszerűsítése és optimalizálása.', gradient: 'from-teal-50 to-emerald-50/60', iconBg: 'from-teal-400 to-emerald-500', hoverBorder: 'hover:border-teal-300' },
  { icon: Megaphone, title: 'Marketing csomagok', desc: 'Havi marketing keretek - egyedi stratégia, hirdetéskezelés, kreatív és automatizáció.', path: '/marketing-csomagok', highlight: true, gradient: 'from-violet-50 to-fuchsia-50/60', iconBg: 'from-violet-500 to-fuchsia-500', hoverBorder: 'hover:border-violet-300' },
];

export default function WebSection() {
  return (
    <SectionWrapper alt>
      <SectionHeading
        title="Ha nem csak megtanulnád, hanem szeretnéd, hogy elkészüljön, abban is tudok segíteni."
        subtitle="Weboldal- és webshopkészítési szolgáltatások kisvállalkozóknak."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className={`bg-gradient-to-br ${s.gradient} rounded-2xl border p-5 hover:shadow-lg transition-all group border-soft-border ${s.hoverBorder}`}
          >
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.iconBg} flex items-center justify-center mb-3 shadow-md`}>
              <s.icon className="w-5 h-5 text-white" strokeWidth={2.2} />
            </div>
            <h3 className="font-bold mb-1 transition-colors text-graphite group-hover:text-deep-purple">{s.title}</h3>
            {s.path && <Link to={s.path} className="text-xs text-deep-purple font-semibold hover:underline mt-1 inline-block">Tudj meg többet →</Link>}
            <p className="text-sm text-muted-foreground">{s.desc}</p>
          </motion.div>
        ))}
      </div>
      <div className="text-center mt-8 flex flex-wrap justify-center gap-4">
        <Link to="/weboldal-keszites" className="inline-flex items-center gap-2 px-6 py-3 bg-pulse-orange text-white rounded-xl font-semibold hover:bg-pulse-orange/90 transition-colors">
          Weboldalt szeretnék <ArrowRight className="w-4 h-4" />
        </Link>
        <Link to="/webshop-keszites" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-deep-purple text-deep-purple rounded-xl font-semibold hover:bg-deep-purple hover:text-white transition-colors">
          Webshopot szeretnék <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </SectionWrapper>
  );
}