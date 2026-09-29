import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Monitor, Smartphone, ShoppingBag } from 'lucide-react';
import { useParallax } from '../../hooks/useParallax';

// Floating course category badges with different parallax depths
const floatingBadges = [
  { emoji: '🔍', label: 'Google', color: '#4285F4', speed: 0.06, pos: 'top-8 -left-6' },
  { emoji: '🎨', label: 'Canva', color: '#18BFD6', speed: 0.1, pos: 'top-1/3 -right-8' },
  { emoji: '🤖', label: 'AI', color: '#7C3AED', speed: 0.04, pos: 'bottom-20 -left-10' },
  { emoji: '🛒', label: 'Webshop', color: '#F97316', speed: 0.12, pos: 'bottom-8 right-4' },
];

function FloatingBadge({ badge }) {
  const ref = useParallax(badge.speed);
  return (
    <div
      ref={ref}
      className={`absolute ${badge.pos} z-20 hidden md:block will-change-transform`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex items-center gap-2 bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-2.5 shadow-xl border border-white/60"
        style={{ boxShadow: `0 8px 32px ${badge.color}33` }}
      >
        <span className="text-xl">{badge.emoji}</span>
        <span className="text-sm font-bold text-graphite">{badge.label}</span>
      </motion.div>
    </div>
  );
}

export default function DigitalShowcaseSection() {
  // Parallax refs for the device mockups - different speeds for depth
  const browserRef = useParallax(0.05);
  const phoneRef = useParallax(0.12);

  return (
    <section className="relative overflow-hidden py-20 md:py-28 px-4" style={{ background: 'linear-gradient(160deg, #0D0517 0%, #1A0A2E 50%, #120820 100%)' }}>
      {/* Decorative glow blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-20 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)', transform: 'translate(30%, -20%)', filter: 'blur(60px)' }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.10) 0%, transparent 70%)', transform: 'translate(-30%, 30%)', filter: 'blur(50px)' }} />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-5"
              style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.35)' }}>
              <span className="text-sm font-bold text-pulse-orange">Minden egy helyen</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-4">
              A digitális világ{' '}
              <span style={{ background: 'linear-gradient(90deg, #F97316, #FB923C)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                érthetően
              </span>
            </h2>
            <p className="text-lg text-white/65 leading-relaxed mb-6">
              Weboldal, webshop, Google, Canva, AI - mindegyik külön művészetnek tűnhet.
              De ha valaki türelmesen elmagyarázza, hirtelen minden összekattan.
              Mi az a valaki.
            </p>
            <div className="space-y-3 mb-8">
              {[
                { icon: Monitor, text: 'Weboldal és webshop, amit megértesz' },
                { icon: Smartphone, text: 'Google és Canva, amit használsz' },
                { icon: ShoppingBag, text: 'AI, ami tényleg időt spórol' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(255,122,26,0.15)', border: '1px solid rgba(255,122,26,0.3)' }}>
                    <item.icon className="w-4 h-4 text-pulse-orange" />
                  </div>
                  <span className="text-white/80 font-medium">{item.text}</span>
                </motion.div>
              ))}
            </div>
            <Link to="/tanfolyamok"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-white font-semibold transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #F97316, #C2410C)', boxShadow: '0 8px 24px rgba(249,115,22,0.35)' }}>
              Tanfolyamokat megnézem <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Right: floating device mockups with parallax */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative h-[420px] md:h-[480px] hidden lg:block"
          >
            {/* Browser window mockup */}
            <div
              ref={browserRef}
              className="absolute top-0 left-0 w-[85%] will-change-transform"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="rounded-2xl overflow-hidden shadow-2xl"
                style={{ border: '1px solid rgba(255,255,255,0.15)' }}
              >
                {/* Browser chrome */}
                <div className="flex items-center gap-2 px-4 py-3" style={{ background: 'rgba(255,255,255,0.08)' }}>
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
                    <div className="w-3 h-3 rounded-full bg-green-400/80" />
                  </div>
                  <div className="flex-1 mx-3 h-6 rounded-md px-3 flex items-center"
                    style={{ background: 'rgba(255,255,255,0.06)' }}>
                    <span className="text-xs text-white/65 font-mono">digitalistudaster.hu</span>
                  </div>
                </div>
                {/* Browser content - website preview */}
                <div className="relative h-[260px] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80"
                    alt="Weboldal preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 40%, rgba(13,5,23,0.5) 100%)' }} />
                </div>
              </motion.div>
            </div>

            {/* Phone mockup - overlapping, different parallax speed for depth */}
            <div
              ref={phoneRef}
              className="absolute bottom-0 right-0 w-[35%] will-change-transform"
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="rounded-[2rem] overflow-hidden shadow-2xl mx-auto"
                style={{ border: '3px solid rgba(255,255,255,0.2)', background: '#0D0517' }}
              >
                {/* Phone notch */}
                <div className="flex justify-center py-2" style={{ background: 'rgba(0,0,0,0.3)' }}>
                  <div className="w-16 h-1.5 rounded-full bg-white/20" />
                </div>
                {/* Phone content - webshop preview */}
                <div className="relative h-[200px] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80"
                    alt="Webshop preview"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, transparent 50%, rgba(13,5,23,0.4) 100%)' }} />
                </div>
              </motion.div>
            </div>

            {/* Floating category badges */}
            {floatingBadges.map((badge, i) => (
              <FloatingBadge key={i} badge={badge} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}