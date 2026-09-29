import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, ShoppingCart, MessageCircle, Sparkles, GraduationCap, Bot } from 'lucide-react';

const pairs = [
{
  problem: 'Van weboldalad, de nem tudod kezelni?',
  solution: 'Megtanítjuk kezelni - lépésről lépésre, türelmesen.',
  icon: Globe,
  gradient: 'from-orange-50 via-white to-amber-50/50',
  iconBg: 'from-orange-400 to-amber-500',
  borderHover: 'hover:border-orange-300'
},
{
  problem: 'Szeretnél webshopot, de félsz a technikai részektől?',
  solution: 'Elkészítjük és betanítjuk az adminfelületet is.',
  icon: ShoppingCart,
  gradient: 'from-purple-50 via-white to-violet-50/50',
  iconBg: 'from-purple-400 to-indigo-500',
  borderHover: 'hover:border-purple-300'
},
{
  problem: 'Mindenki szakzsargonban magyaráz, és te csak bólogatsz?',
  solution: 'Mi emberi nyelven magyarázunk - mindig, minden témában.',
  icon: MessageCircle,
  gradient: 'from-teal-50 via-white to-emerald-50/50',
  iconBg: 'from-teal-400 to-cyan-500',
  borderHover: 'hover:border-teal-300'
},
{
  problem: 'Használnád a Google-t, Canva-t vagy AI-t, de minden bonyolultnak tűnik?',
  solution: 'Google, Canva és AI tanfolyamok érthetően, kezdőknek is.',
  icon: Sparkles,
  gradient: 'from-rose-50 via-white to-pink-50/50',
  iconBg: 'from-rose-400 to-pink-500',
  borderHover: 'hover:border-rose-300'
},
{
  problem: 'Elkészült a weboldalad, de senki nem tanított meg kezelni?',
  solution: 'Nálunk az átadás oktatással együtt történik - mindig.',
  icon: GraduationCap,
  gradient: 'from-sky-50 via-white to-blue-50/50',
  iconBg: 'from-sky-400 to-blue-500',
  borderHover: 'hover:border-sky-300'
},
{
  problem: 'Cégvezetőként érzed, hogy az AI-t kellene használnod, de nem tudod, hol kezdd?',
  solution: 'AI audit, rendszertervezés és bevezetés - érthetően, cégeknek.',
  icon: Bot,
  gradient: 'from-violet-50 via-white to-purple-50/50',
  iconBg: 'from-violet-500 to-fuchsia-500',
  borderHover: 'hover:border-violet-300'
}];

export default function ProblemSection() {
  return (
    <section className="py-[80px] px-4 sm:px-6 lg:px-8 bg-sandstone">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12">
          
          <p className="text-sm font-bold text-pulse-orange uppercase tracking-widest mb-3">Felismered magad?</p>
          <h2 className="text-[36px] font-black text-[#171226] leading-tight mb-3">
            Ismerős valamelyik?
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {pairs.map((pair, i) =>
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y: -4 }}
            className={`bg-gradient-to-br ${pair.gradient} rounded-2xl border border-soft-border shadow-sm overflow-hidden transition-all ${pair.borderHover}`}>
            <div className="px-6 py-4 border-b border-black/5 flex items-start gap-3">
              <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${pair.iconBg} flex items-center justify-center shrink-0 shadow-md`}>
                <pair.icon className="w-4.5 h-4.5 text-white" strokeWidth={2.2} />
              </div>
              <p className="text-[14px] text-muted-foreground leading-relaxed pt-1">{pair.problem}</p>
            </div>
            <div className="px-6 py-4 border-l-4 border-pulse-orange">
              <p className="text-[15px] text-graphite font-semibold leading-relaxed">{pair.solution}</p>
            </div>
          </motion.div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center">
          
          <p className="text-base italic text-graphite/60 mb-6 leading-relaxed">
            "Nem vagy lemaradva. Csak eddig nem volt, aki érthetően végigvezetett volna."
          </p>
          <Link to="/konzultacio"
          className="inline-flex items-center gap-2 px-7 py-3.5 bg-pulse-orange hover:bg-pulse-orange/90 text-white font-semibold rounded-[10px] transition-all shadow-lg shadow-pulse-orange/25 text-[15px]">
            Segítséget kérek <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>);

}