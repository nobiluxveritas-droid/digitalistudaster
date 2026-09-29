import React, { useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, useSpring } from 'framer-motion';

const cards = [
  {
    src: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=900',
    alt: 'AI Alapozás',
    label: 'AI Alapozás',
    sub: 'Tanfolyam',
    path: '/ai-alapozas',
    color: '#7C3AED',
    tall: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=900',
    alt: 'Google Alapok',
    label: 'Google Alapok',
    sub: 'Tanfolyam',
    path: '/google-alapok',
    color: '#1A73E8',
    tall: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=900',
    alt: 'AI Automatizáció',
    label: 'AI Automatizáció',
    sub: 'Cégeknek',
    path: '/ai-automatizacio-cegeknek',
    color: '#F97316',
    tall: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=900',
    alt: 'Weboldal készítés',
    label: 'Weboldal készítés',
    sub: 'Szolgáltatás',
    path: '/weboldal-keszites',
    color: '#059669',
    tall: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=900',
    alt: 'Webshop készítés',
    label: 'Webshop készítés',
    sub: 'Szolgáltatás',
    path: '/webshop-keszites',
    color: '#DC2626',
    tall: false,
  },
];

function MagneticCard({ card, index }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const x = useSpring(0, { stiffness: 60, damping: 20, mass: 0.8 });
  const y = useSpring(0, { stiffness: 60, damping: 20, mass: 0.8 });

  const handleMouseMove = useCallback((e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const maxDist = 220;
    if (dist < maxDist) {
      const strength = (1 - dist / maxDist) * 18;
      x.set(dx * strength / dist);
      y.set(dy * strength / dist);
    } else {
      x.set(0);
      y.set(0);
    }
  }, [x, y]);

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
    setHovered(false);
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      className={`relative rounded-3xl overflow-hidden shadow-2xl cursor-pointer group ${card.tall ? 'row-span-2' : ''}`}
      style={{ height: card.tall ? '340px' : '158px' }}
    >
      <Link to={card.path} className="block w-full h-full">
        <img
          src={card.src}
          alt={card.alt}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {/* Overlay */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: `linear-gradient(to top, ${card.color}ee 0%, ${card.color}55 40%, transparent 70%)`,
            opacity: hovered ? 1 : 0.7,
          }}
        />
        {/* Label */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <span className="block text-[10px] font-bold uppercase tracking-widest text-white/70 mb-0.5">{card.sub}</span>
          <span className="block text-base font-black text-white leading-tight">{card.label}</span>
        </div>
        {/* Hover arrow */}
        <div
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
          style={{
            background: 'rgba(255,255,255,0.2)',
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'scale(1)' : 'scale(0.6)',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 11L11 3M11 3H5M11 3V9" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </Link>
    </motion.div>
  );
}

export default function HeroImageGrid() {
  const containerRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    // propagate event to all cards via DOM (cards listen via their own handlers)
    const cards = containerRef.current?.querySelectorAll('[data-magnetic]');
    cards?.forEach(card => card.dispatchEvent(new MouseEvent('mousemove', { clientX: e.clientX, clientY: e.clientY, bubbles: false })));
  }, []);

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4, duration: 0.8 }}
      className="hidden lg:grid grid-cols-2 gap-4 items-start"
      style={{ gridTemplateRows: 'auto auto' }}
    >
      {cards.map((card, i) => (
        <MagneticCard key={card.path} card={card} index={i} />
      ))}
    </motion.div>
  );
}