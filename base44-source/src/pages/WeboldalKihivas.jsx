import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  Globe, CheckCircle, ArrowRight, Calendar, Clock, Sparkles,
  MapPin, Monitor, Search, MessageCircle, Zap, Target
} from 'lucide-react';
import { addToCart, clearCart } from '../lib/cart';

const PRICE = 119000;

const MODULES = [
  { num: '1', title: 'Tervezés és szerkezet', desc: 'Milyen oldalak kellenek? Bemutatkozó, szolgáltatások, kapcsolat, árajánlatkérő.', icon: Target },
  { num: '2', title: 'Bemutatkozó oldal', desc: 'Saját arculat, szöveg, kép, bemutatkozás - ami bizalmat épít.', icon: Globe },
  { num: '3', title: 'Szolgáltatások oldal', desc: 'Konkrét szolgáltatások, árak, leírások - világos ajánlat.', icon: Sparkles },
  { num: '4', title: 'Kapcsolatfelvétel', desc: 'Ajánlatkérő űrlap, kapcsolati adatok, térkép, social linkek.', icon: MessageCircle },
  { num: '5', title: 'Alap SEO', desc: 'Google-barát szerkezet, meta adatok, helyi kereső optimalizálás.', icon: Search },
  { num: '6', title: 'Kezelhetőség', desc: 'Hogyan frissítsd tartalmad, képeidet, szövegeidet egyedül.', icon: Monitor },
];

const OUTCOMES = [
  'Saját működő bemutatkozó weboldalad lesz',
  'Érted a weboldalad szerkezetét és logikáját',
  'Tudsz magadnak tartalmat frissíteni',
  'Az ügyfeleid megtalálnak a Google-ben',
  'Professzionális benyomást keltesz',
  'Önállóan tudod kezelni a digitális jelenléted',
];

export default function WeboldalKihivas() {
  const navigate = useNavigate();

  const handleBuy = () => {
    clearCart();
    addToCart({
      id: 'weboldal-kihivas',
      title: 'Weboldal kihívás - saját weboldal felépítése',
      price: PRICE,
    });
    navigate('/checkout');
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden py-16 md:py-24 px-4"
        style={{ background: 'linear-gradient(160deg, #1A0A2E 0%, #2D0D5C 50%, #1E0D35 100%)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-20"
            style={{ background: 'radial-gradient(circle, #FF7A1A 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-15"
            style={{ background: 'radial-gradient(circle, #6F3DFF 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            {/* LEFT: Text */}
            <div className="text-center md:text-left">
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6 border"
                style={{ background: 'rgba(255,122,26,0.15)', borderColor: 'rgba(255,122,26,0.4)' }}>
                <Globe className="w-4 h-4 text-pulse-orange" />
                <span className="text-sm font-semibold text-pulse-orange">Weboldal kihívás</span>
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">
                Építsd fel a saját{' '}
                <span style={{ background: 'linear-gradient(90deg, #FF7A1A, #6F3DFF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  bemutatkozó weboldalad
                </span>
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                className="text-lg text-white/65 max-w-xl mx-auto md:mx-0 leading-relaxed mb-8">
                Vállalkozói bemutatkozó weboldal felépítése: szerkezet, szöveg, SEO, kapcsolatfelvétel. Saját digitális jelenlét, amit magad is tudsz kezelni.
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                className="flex flex-wrap justify-center md:justify-start gap-3">
                <Link to="/latvanyterves-arajanlat"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-black text-base transition-all hover:scale-105"
                  style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 8px 32px rgba(255,122,26,0.4)' }}>
                  Kitöltöm a weboldal kérdőívet <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/esemenyek"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-xl font-semibold text-white/80 hover:text-white transition-all border"
                  style={{ borderColor: 'rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.07)' }}>
                  <Calendar className="w-4 h-4" /> Aktuális időpontok
                </Link>
              </motion.div>
            </div>

            {/* RIGHT: Image */}
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
              className="hidden md:block relative">
              <div className="absolute -top-6 -right-6 w-48 h-48 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(111,61,255,0.12) 0%, transparent 70%)' }} />
              <div className="relative rounded-2xl overflow-hidden shadow-2xl"
                style={{ border: '2px solid rgba(255,255,255,0.1)' }}>
                <img src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80" alt="Weboldal kihívás"
                  className="w-full h-[360px] object-cover" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 50%, rgba(13,5,23,0.6) 100%)' }} />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* KINEK SZÓL */}
      <section className="py-14 px-4 bg-warm-pearl">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-black text-graphite mb-3">Kinek szól?</h2>
            <p className="text-graphite/50 max-w-xl mx-auto">Azoknak, akik saját weboldalt akarnak felépíteni - érthetően, gyakorlatiasan.</p>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: Globe, title: 'Vállalkozóknak', desc: 'Akik bemutatkozó weboldalt akarnak, amit maguk is tudnak kezelni.' },
              { icon: Target, title: 'Szolgáltatóknak', desc: 'Akik világosan akarják kommunikálni a szolgáltatásaikat.' },
              { icon: Search, title: 'Aki megtalálható akar lenni', desc: 'Akik az ügyfeleiket a Google-ből is meg akarják szerezni.' },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="bg-white rounded-2xl border border-soft-border p-5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: 'linear-gradient(135deg, #FF7A1A22, #6F3DFF22)' }}>
                  <item.icon className="w-5 h-5 text-pulse-orange" />
                </div>
                <h3 className="font-bold text-graphite text-sm mb-1">{item.title}</h3>
                <p className="text-xs text-graphite/60 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MIT ÉPÍTÜNK FEL */}
      <section className="py-14 px-4" style={{ background: 'linear-gradient(135deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
              style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.35)' }}>
              <Zap className="w-4 h-4 text-pulse-orange" />
              <span className="text-sm font-bold text-pulse-orange">Mit építünk fel?</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white mb-3">6 modul - és kész a weboldalad</h2>
            <p className="text-white/55 max-w-xl mx-auto">Lépésről lépésre, gyakorlatias feladatokkal. A végén működő weboldalad lesz.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {MODULES.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="rounded-2xl p-5"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'linear-gradient(135deg, #FF7A1A, #6F3DFF)' }}>
                    <m.icon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-black text-pulse-orange">{m.num}.</span>
                      <h3 className="font-bold text-white text-sm">{m.title}</h3>
                    </div>
                    <p className="text-xs text-white/55 leading-relaxed">{m.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* EREDMÉNYEK */}
      <section className="py-14 px-4 bg-warm-pearl">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-black text-graphite mb-3">Mit kapsz a végére?</h2>
            <p className="text-graphite/50 max-w-xl mx-auto">Konkrét, kézzelfogható eredmény - nem csak elmélet.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {OUTCOMES.map((o, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 bg-white rounded-xl border border-soft-border p-4">
                <CheckCircle className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <span className="text-sm text-graphite/80 leading-relaxed font-medium">{o}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ÁR + CTA */}
      <section className="py-16 px-4" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <div className="max-w-xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
            style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.3)' }}>
            <Clock className="w-4 h-4 text-pulse-orange" />
            <span className="text-sm font-bold text-pulse-orange">14 napos program</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-3">{PRICE.toLocaleString('hu-HU')} Ft</h2>
          <p className="text-white/60 mb-8 leading-relaxed">Teljes program, gyakorlati feladatokkal, támogatással. Utána magad is tudod kezelni a weboldalad.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/latvanyterves-arajanlat"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-white font-black text-base transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #FF7A1A, #C2410C)', boxShadow: '0 8px 32px rgba(255,122,26,0.4)' }}>
              Kitöltöm a weboldal kérdőívet <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/esemenyek"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl font-semibold text-white/80 hover:text-white transition-all border"
              style={{ borderColor: 'rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.07)' }}>
              <Calendar className="w-4 h-4" /> Aktuális időpontok
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}