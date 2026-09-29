import { useEffect, useRef } from 'react';

/**
 * Performant parallax scrolling hook.
 * - Uses requestAnimationFrame for smooth, batched updates
 * - Respects prefers-reduced-motion: reduce
 * - Disabled on mobile (< 768px) for performance
 * - Directly manipulates DOM transform (no React re-renders)
 * - GPU-accelerated via translate3d + will-change
 *
 * @param {number} speed - Parallax intensity (0.05 = very subtle, 0.15 = moderate). Default 0.08.
 * @returns {React.RefObject} Ref to attach to the element that should move.
 */
export function useParallax(speed = 0.08) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect reduced motion preference - no movement at all
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Disable on mobile for performance and to avoid jank
    if (window.matchMedia('(max-width: 767px)').matches) return;

    let ticking = false;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elementCenter = rect.top + rect.height / 2;
      const viewportCenter = windowHeight / 2;
      const distanceFromCenter = elementCenter - viewportCenter;
      const offset = distanceFromCenter * speed;
      el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [speed]);

  return ref;
}