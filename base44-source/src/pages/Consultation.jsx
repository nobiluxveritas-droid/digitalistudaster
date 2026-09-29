import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, BookOpen, Cpu, Globe, Palette, Monitor, Smartphone, Settings, CheckCircle, ArrowRight } from 'lucide-react';

const HERO_IMG = 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=1400&q=80';
const SIDE_IMG = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80';
import SectionWrapper from '../components/shared/SectionWrapper';
import SectionHeading from '../components/shared/SectionHeading';
import CTAButton from '../components/shared/CTAButton';
import ContactForm from '../components/shared/ContactForm';
import CTASection from '../components/shared/CTASection';
import ParallaxHeroBackground from '../components/shared/ParallaxHeroBackground';

const helpAreas = [
  { icon: BookOpen, text: 'Tanfolyamválasztás' },
  { icon: Monitor, text: 'Digitális elakadás' },
  { icon: Cpu, text: 'AI elindulás' },
  { icon: Settings, text: 'AI automatizációs lehetőségek első áttekintése' },
  { icon: Globe, text: 'Weboldal / webshop indulás' },
  { icon: Smartphone, text: 'Vállalkozói online jelenlét' },
  { icon: Palette, text: 'Canva / Google / technikai kérdések' },
];

const steps = [
  { num: '1', title: 'Időpontfoglalás', desc: 'Válassz időpontot vagy küldj üzenetet az érdeklődéseddel.' },
  { num: '2', title: 'Rövid felmérés', desc: 'Egy pár kérdés alapján felkészülünk a beszélgetésre.' },
  { num: '3', title: 'Online konzultáció', desc: 'Személyes, 1:1 online megbeszélés, ahol átbeszéljük a helyzetedet.' },
  { num: '4', title: 'Javaslat és irány', desc: 'Kapod a konkrét következő lépéseket.' },
];

export default function Consultation() {
  useEffect(() => {
    document.title = 'Digitális Konzultáció | Digitális TudásTér';
  }, []);

  return (
    <div>
      <section className="relative overflow-hidden" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1E0D35 100%)' }}>
        <ParallaxHeroBackground
          src={HERO_IMG}
          speed={0.06}
          imgStyle={{ opacity: 0.20 }}
        />
        <div className="relative z-10 max-w-5xl mx-auto px-4 pt-16 pb-24 md:pt-24 md:pb-32">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-pulse-orange to-deep-purple flex items-center justify-center mb-6">
                <MessageCircle className="w-7 h-7 text-white" />
              </motion.div>
              <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">
                Nem tudod, merre indulj?{' '}
                <span style={{ background: 'linear-gradient(90deg, #F97316, #22C55E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Beszéljük át.
                </span>
              </motion.h1>
              <p className="text-lg text-white/70 max-w-xl mb-8 leading-relaxed">
                1:1 személyes konzultáció, amelyben segítek eligazodni a digitális lehetőségek között - legyen szó tanfolyamokról, AI-ról, weboldalról vagy vállalkozói online jelenlétről.
              </p>
              <a href="#form"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-white font-bold text-base transition-all hover:scale-105"
                style={{ background: '#22C55E', boxShadow: '0 8px 32px rgba(34,197,94,0.4)' }}>
                Konzultációt kérek <ArrowRight className="w-5 h-5" />
              </a>
            </div>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
              className="hidden md:block relative">
              <div className="absolute -bottom-6 -left-6 w-48 h-48 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(34,197,94,0.10) 0%, transparent 70%)' }} />
              <img src={SIDE_IMG} alt="Digitális konzultáció"
                className="w-full rounded-2xl shadow-2xl"
                style={{ border: '2px solid rgba(255,255,255,0.1)', transform: 'rotate(-1deg)' }} />
            </motion.div>
          </div>
        </div>
      </section>

      <SectionWrapper>
        <SectionHeading title="Kinek ajánlott?" />
        <div className="grid sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
          {['Akik nem tudják, hol kezdjék', 'Akik elakadtak egy digitális feladatban', 'Vállalkozóknak, akik online jelenlétet építenének', 'Akik tanfolyamot választanának, de nem tudják, melyik lenne a legjobb'].map((t, i) => (
            <div key={i} className="flex items-start gap-3 bg-white rounded-2xl border border-soft-border p-4">
              <CheckCircle className="w-5 h-5 text-pulse-orange mt-0.5 shrink-0" />
              <span className="text-graphite">{t}</span>
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper alt>
        <SectionHeading title="Miben segíthet a konzultáció?" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {helpAreas.map((h, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl border border-soft-border p-5 flex items-center gap-3 hover:shadow-md transition-all">
              <h.icon className="w-6 h-6 text-pulse-orange shrink-0" />
              <span className="text-sm font-medium text-graphite">{h.text}</span>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <SectionHeading title="Hogyan működik?" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {steps.map((s, i) => (
            <div key={i} className="text-center">
              <div className="w-12 h-12 rounded-full bg-pulse-orange text-white text-xl font-bold flex items-center justify-center mx-auto mb-3">
                {s.num}
              </div>
              <h3 className="font-bold text-graphite mb-1">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </SectionWrapper>

      {/* Placeholder for calendar integration */}
      <SectionWrapper alt>
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-white rounded-3xl border-2 border-dashed border-soft-border p-8">
            <MessageCircle className="w-10 h-10 text-muted-foreground/40 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-graphite mb-2">Időpontfoglaló hamarosan</h3>
            <p className="text-muted-foreground text-sm">Az online időpontfoglaló rendszer integrációja később kerül beépítésre. Addig is küldj üzenetet az alábbi űrlapon!</p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper id="form">
        <div className="max-w-2xl mx-auto">
          <ContactForm defaultInterest="Konzultáció" title="Konzultációt kérek" />
        </div>
      </SectionWrapper>

      <CTASection title="Beszéljünk a digitális lehetőségeidről!" buttons={[
        { label: 'Konzultációt kérek', to: '#form' },
      ]} />
    </div>
  );
}