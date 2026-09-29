import React, { useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

/**
 * Animált kép komponens mask/clip-path reveal hatással.
 * A kép előtt egy lila/narancs fedőréteg van, ami görgetésre ellenkező irányba elhúzódik.
 *
 * Props:
 * - src: kép URL
 * - alt: alt szöveg
 * - revealDirection: 'left' | 'right' | 'up' | 'down' (alapértelmezett: 'left')
 * - overlayColor: 'purple' | 'orange' | 'gradient' (alapértelmezett: 'gradient')
 * - aspectRatio: '16:9' | '4:3' | '1:1' (alapértelmezett: '16:9')
 * - eager: boolean — hero képekhez true (eager betöltés, fetchpriority high)
 * - className: extra osztályok
 */
const OVERLAY_COLORS = {
  purple: '#3B1E54',
  orange: '#F97316',
  gradient: 'linear-gradient(135deg, #3B1E54, #F97316)',
};

const ASPECT_CLASSES = {
  '16:9': 'aspect-[16/9]',
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square',
};

const ASPECT_DIMS = {
  '16:9': { width: 1600, height: 900 },
  '4:3': { width: 1200, height: 900 },
  '1:1': { width: 800, height: 800 },
};

export default function AnimatedImageReveal({
  src,
  alt,
  revealDirection = 'left',
  overlayColor = 'gradient',
  aspectRatio = '16:9',
  eager = false,
  className = '',
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const prefersReduced = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const overlayBg = OVERLAY_COLORS[overlayColor] || OVERLAY_COLORS.gradient;
  const aspectClass = ASPECT_CLASSES[aspectRatio] || ASPECT_CLASSES['16:9'];
  const dims = ASPECT_DIMS[aspectRatio] || ASPECT_DIMS['16:9'];
  const loadingMode = eager ? 'eager' : 'lazy';
  const fetchPriority = eager ? 'high' : 'auto';

  // Reveal animációk - a fedőréteg elhúzódik
  const overlayVariants = {
    hidden: { x: 0, y: 0, clipPath: 'inset(0 0 0 0)' },
    visible: {
      x: revealDirection === 'left' ? '-100%' : revealDirection === 'right' ? '100%' : 0,
      y: revealDirection === 'up' ? '-100%' : revealDirection === 'down' ? '100%' : 0,
      clipPath: 'inset(0 0 0 0)',
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const imageVariants = {
    hidden: { scale: 1.15, opacity: 0.5 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 },
    },
  };

  // Hiba esetén: ne maradjon nagy üres téglalap —fallback háttér
  if (imgError) {
    return (
      <div ref={ref} className={`relative overflow-hidden rounded-2xl ${aspectClass} ${className}`}
        style={{ background: overlayBg }}>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white/40 text-sm">{alt || 'Kép nem elérhető'}</span>
        </div>
      </div>
    );
  }

  // Reduced motion: egyszerű fade
  if (prefersReduced) {
    return (
      <div ref={ref} className={`relative overflow-hidden rounded-2xl ${aspectClass} ${className}`}>
        <img
          src={src}
          alt={alt}
          width={dims.width}
          height={dims.height}
          loading={loadingMode}
          decoding="async"
          fetchpriority={fetchPriority}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div ref={ref} className={`relative overflow-hidden rounded-2xl ${aspectClass} ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        width={dims.width}
        height={dims.height}
        loading={loadingMode}
        decoding="async"
        fetchpriority={fetchPriority}
        onError={() => setImgError(true)}
        variants={imageVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <motion.div
        variants={overlayVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="absolute inset-0 z-10"
        style={{ background: overlayBg }}
      />
    </div>
  );
}