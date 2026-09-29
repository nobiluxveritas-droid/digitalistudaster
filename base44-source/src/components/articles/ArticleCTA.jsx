import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Cikk végi CTA banner - glassmorphism, glow, lassú háttérmozgás.
 * Narancs CTA gomb hoverrel.
 *
 * Props:
 * - title: CTA címe
 * - text: CTA szövege
 * - buttons: [{ link, label }] - gombok
 */
export default function ArticleCTA({ title, text, buttons = [] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div ref={ref} className="rounded-3xl p-8 my-12 text-center"
        style={{
          background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.08), rgba(124, 58, 237, 0.08))',
          border: '1.5px solid rgba(249, 115, 22, 0.12)',
        }}>
        {title && <p className="text-xl font-black text-deep-purple mb-3">{title}</p>}
        {text && <p className="text-graphite/70 mb-6 max-w-xl mx-auto leading-relaxed">{text}</p>}
        <div className="flex flex-wrap justify-center gap-3">
          {buttons.map((btn, i) => (
            <CTAButton key={i} btn={btn} primary={i === 0} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-3xl p-8 my-12 text-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.08), rgba(124, 58, 237, 0.08))',
        border: '1.5px solid rgba(249, 115, 22, 0.12)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Lassú háttérmozgás */}
      <motion.div
        animate={inView ? {
          backgroundPosition: ['0% 0%', '100% 100%'],
        } : {}}
        transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: 'radial-gradient(circle at 30% 50%, rgba(249, 115, 22, 0.15), transparent 50%), radial-gradient(circle at 70% 50%, rgba(124, 58, 237, 0.15), transparent 50%)',
          backgroundSize: '200% 200%',
        }}
      />
      <div className="relative">
        {/* Glow hatás belépéskor */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: [0, 0.2, 0] } : {}}
          transition={{ duration: 2.5, delay: 0.3 }}
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, rgba(249, 115, 22, 0.12), transparent 60%)' }}
        />
        <div className="relative">
          {title && <p className="text-xl font-black text-deep-purple mb-3">{title}</p>}
          {text && <p className="text-graphite/70 mb-6 max-w-xl mx-auto leading-relaxed">{text}</p>}
          <div className="flex flex-wrap justify-center gap-3">
            {buttons.map((btn, i) => (
              <CTAButton key={i} btn={btn} primary={i === 0} />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CTAButton({ btn, primary }) {
  const isExternal = btn.link?.startsWith('http');
  const className = `inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-base transition-all hover:scale-105 hover:shadow-lg ${
    primary ? 'text-white' : 'text-deep-purple border-2 border-deep-purple/30 hover:border-deep-purple'
  }`;
  const style = primary
    ? { background: '#F97316', boxShadow: '0 6px 24px rgba(249, 115, 22, 0.35)' }
    : { background: 'rgba(59, 30, 84, 0.06)' };

  const content = (
    <>
      {btn.label} <ArrowRight className="w-5 h-5" />
    </>
  );

  return isExternal ? (
    <a href={btn.link} target="_blank" rel="noopener noreferrer" className={className} style={style}>
      {content}
    </a>
  ) : (
    <Link to={btn.link} className={className} style={style}>
      {content}
    </Link>
  );
}