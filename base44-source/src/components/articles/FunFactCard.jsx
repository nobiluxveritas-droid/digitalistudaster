import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Lightbulb } from 'lucide-react';

/**
 * Fun fact blokk - görgetésre animálva, finom glow hatással.
 * Csak egyszer animálódik, nem villog.
 *
 * Props:
 * - title: a fun fact címe (alapértelmezett: "Fun fact")
 * - text: a fun fact szövege
 * - icon: opcionális ikon komponens
 */
export default function FunFactCard({ title = 'Fun fact', text, icon: Icon = Lightbulb }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div ref={ref} className="relative rounded-2xl p-6 my-8 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.06), rgba(249, 115, 22, 0.06))',
          border: '1.5px solid rgba(124, 58, 237, 0.2)',
        }}>
        <div className="flex items-start gap-4">
          <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #F97316)' }}>
            <Icon className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: '#7C3AED' }}>{title}</p>
            <p className="text-graphite leading-relaxed text-base">{text}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-2xl p-6 my-8 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.06), rgba(249, 115, 22, 0.06))',
        border: '1.5px solid rgba(124, 58, 237, 0.2)',
      }}
    >
      {/* Glow effect - csak belépéskor */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: [0, 0.15, 0] } : {}}
        transition={{ duration: 2, times: [0, 0.5, 1] }}
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(124, 58, 237, 0.12), transparent 70%)',
        }}
      />
      <div className="relative flex items-start gap-4">
        <motion.div
          initial={{ scale: 0.8, rotate: -10 }}
          animate={inView ? { scale: 1, rotate: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2, ease: 'backOut' }}
          className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
          style={{ background: 'linear-gradient(135deg, #7C3AED, #F97316)' }}>
          <Icon className="w-5 h-5 text-white" />
        </motion.div>
        <div>
          <p className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: '#7C3AED' }}>{title}</p>
          <p className="text-graphite leading-relaxed text-base">{text}</p>
        </div>
      </div>
    </motion.div>
  );
}