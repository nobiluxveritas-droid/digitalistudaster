import React, { useRef, useState, useEffect } from 'react';
import { registerParallax, unregisterParallax } from '@/lib/scrollParallaxManager';

const ASPECT_CLASSES = {
  '16:9': 'aspect-[16/9]',
  '4:3': 'aspect-[4/3]',
  '3:2': 'aspect-[3/2]',
  '1:1': 'aspect-square',
};

const ASPECT_DIMS = {
  '16:9': { width: 1600, height: 900 },
  '4:3': { width: 1200, height: 900 },
  '3:2': { width: 1200, height: 800 },
  '1:1': { width: 800, height: 800 },
};

/**
 * Scroll-scrub parallax kép komponens.
 * A kép a görgetés pozíciójához kötve folyamatosan mozog (nem egyszeri animáció).
 *
 * Props:
 * - src: kép URL
 * - alt: alt szöveg
 * - aspectRatio: '16:9' | '4:3' | '3:2' | '1:1'
 * - maxOffset: asztali maximális elmozdulás képpontban (default: 60)
 * - maxOffsetMobile: mobil maximális elmozdulás (default: 25)
 * - scale: asztali nagyítás (default: 1.08)
 * - scaleMobile: mobil nagyítás (default: 1.04)
 * - overflowPercent: kép elem magassága a konténer százalékában (default: 120)
 * - eager: hero képekhez true
 * - className: extra osztályok
 */
export default function ScrollParallaxImage({
  src,
  alt,
  aspectRatio = '16:9',
  maxOffset = 60,
  maxOffsetMobile = 25,
  scale = 1.08,
  scaleMobile = 1.04,
  overflowPercent = 120,
  eager = false,
  className = '',
}) {
  const containerRef = useRef(null);
  const imgRef = useRef(null);
  const [imgError, setImgError] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  const aspectClass = ASPECT_CLASSES[aspectRatio] || ASPECT_CLASSES['16:9'];
  const dims = ASPECT_DIMS[aspectRatio] || ASPECT_DIMS['16:9'];
  const loadingMode = eager ? 'eager' : 'lazy';
  const fetchPriority = eager ? 'high' : 'auto';
  const imgTop = `${-(overflowPercent - 100) / 2}%`;
  const imgHeight = `${overflowPercent}%`;

  // prefers-reduced-motion figyelése
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mq.matches);
    const handler = (e) => setPrefersReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Parallax rendszer beállítása
  useEffect(() => {
    if (prefersReduced) return;

    const container = containerRef.current;
    const img = imgRef.current;
    if (!container || !img) return;

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const offset = isMobile ? maxOffsetMobile : maxOffset;
    const targetScale = isMobile ? scaleMobile : scale;

    // Kezdőállapot: opacity 0, translate 24px, scale 1.03
    img.style.opacity = '0';
    img.style.transform = `translate3d(0, 24px, 0) scale(1.03)`;
    img.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';

    let entranceDone = false;
    const instance = { visible: false, update: null };

    // Belépési animáció: amikor a kép először belép a viewportba
    const entranceIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !entranceDone) {
            entranceDone = true;
            requestAnimationFrame(() => {
              img.style.opacity = '1';
              img.style.transform = `translate3d(0, 0px, 0) scale(${targetScale})`;
            });
            // Belépés után: váltás scroll-vezérelt módra (transition eltávolítása)
            setTimeout(() => {
              img.style.transition = 'none';
              instance.visible = true;
              updateTransform(window.innerHeight);
            }, 650);
            entranceIO.unobserve(container);
          }
        });
      },
      { rootMargin: '50px 0px', threshold: 0.05 }
    );
    entranceIO.observe(container);

    // Láthatóság figyelése a parallax számára (kiterjesztett rootMargin)
    const visIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entranceDone) {
            instance.visible = entry.isIntersecting;
          }
          if (entry.isIntersecting) {
            img.style.willChange = 'transform';
          } else {
            img.style.willChange = 'auto';
          }
        });
      },
      { rootMargin: '200px 0px 200px 0px' }
    );
    visIO.observe(container);

    // Scroll-vezérelt transzformáció számítása
    function updateTransform(vh) {
      if (!entranceDone || !instance.visible) return;
      const rect = container.getBoundingClientRect();
      const elementTop = rect.top;
      const elementHeight = rect.height;

      // Progress: 0 (kép a viewport alján) → 1 (kép a viewport tetején)
      let progress = (vh - elementTop) / (vh + elementHeight);
      progress = Math.max(0, Math.min(1, progress));

      // Mozgástartomány korlátozása a kép magasságának 10%-ára
      const maxMove = Math.min(offset, elementHeight * 0.1);
      const y = maxMove - progress * (maxMove * 2);

      img.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${targetScale})`;
    }

    instance.update = updateTransform;
    registerParallax(instance);

    return () => {
      entranceIO.disconnect();
      visIO.disconnect();
      unregisterParallax(instance);
    };
  }, [prefersReduced, maxOffset, maxOffsetMobile, scale, scaleMobile, overflowPercent]);

  // Hiba esetén: diszkrét helyőrző (nem nagy színes blokk)
  if (imgError) {
    return (
      <div
        ref={containerRef}
        className={`relative overflow-hidden rounded-[14px] md:rounded-[20px] ${aspectClass} ${className}`}
        style={{
          background: '#f5f0f8',
          border: '1px solid rgba(124, 58, 237, 0.08)',
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-muted-foreground/40 text-sm">{alt || 'Kép nem elérhető'}</span>
        </div>
      </div>
    );
  }

  // Reduced motion: statikus kép, nincs parallax, nincs belépés
  if (prefersReduced) {
    return (
      <div
        ref={containerRef}
        className={`relative overflow-hidden rounded-[14px] md:rounded-[20px] ${aspectClass} ${className}`}
        style={{
          border: '1px solid rgba(124, 58, 237, 0.08)',
          boxShadow: '0 4px 20px rgba(26, 13, 40, 0.05)',
        }}
      >
        <img
          src={src}
          alt={alt}
          width={dims.width}
          height={dims.height}
          loading={loadingMode}
          decoding="async"
          fetchpriority={fetchPriority}
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-[14px] md:rounded-[20px] ${aspectClass} ${className}`}
      style={{
        border: '1px solid rgba(124, 58, 237, 0.08)',
        boxShadow: '0 4px 20px rgba(26, 13, 40, 0.05)',
      }}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={dims.width}
        height={dims.height}
        loading={loadingMode}
        decoding="async"
        fetchpriority={fetchPriority}
        onError={() => setImgError(true)}
        className="absolute left-0 w-full"
        style={{
          height: imgHeight,
          top: imgTop,
          objectFit: 'cover',
          opacity: 0,
        }}
      />
    </div>
  );
}