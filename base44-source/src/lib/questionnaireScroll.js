import { useEffect, useRef, useCallback } from 'react';

const HEADER_OFFSET = 90;

function getPrefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Közös hook kérdőívek lépésváltó görgetéséhez.
 *
 * Funkciók:
 * 1. step változáskor automatikusan a kérdőív tetejére gördül (AnimatePresence után)
 * 2. transitioningRef: védelem a gyors kattintások okozta ugrálás és dupla léptetés ellen
 * 3. scrollToFirstError: validációs hiba esetén az első hibás mezőhöz gördül
 *
 * @param {React.RefObject} containerRef - A kérdőív konténer ref-je
 * @param {number} step - Az aktuális lépés indexe
 */
export function useQuestionnaireScroll(containerRef, step) {
  const transitioningRef = useRef(false);
  const isInitialRender = useRef(true);

  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false;
      return;
    }

    const prefersReduced = getPrefersReducedMotion();
    // AnimatePresence mode="wait": az új lépés az exit animáció után jelenik meg (~200ms)
    const delay = prefersReduced ? 50 : 250;

    const timer = setTimeout(() => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollY = window.scrollY + rect.top - HEADER_OFFSET;
      window.scrollTo({
        top: Math.max(0, scrollY),
        behavior: prefersReduced ? 'auto' : 'smooth',
      });

      // Akadálymentes fókusz a lépés címsorára (preventScroll: nem nyit billentyűzetet mobilon)
      requestAnimationFrame(() => {
        const heading = container.querySelector('h2');
        if (heading) {
          heading.setAttribute('tabindex', '-1');
          try { heading.focus({ preventScroll: true }); } catch (e) { /* noop */ }
        }
      });
    }, delay);

    // Guard feloldása a görgetés után
    const guardTimer = setTimeout(() => {
      transitioningRef.current = false;
    }, delay + 500);

    return () => {
      clearTimeout(timer);
      clearTimeout(guardTimer);
    };
  }, [step]);

  const scrollToFirstError = useCallback((errors) => {
    if (!errors || Object.keys(errors).length === 0) return;

    const prefersReduced = getPrefersReducedMotion();

    requestAnimationFrame(() => {
      const container = containerRef.current;
      if (!container) return;

      // Első hibaüzenet keresése (data-error attribútum vagy text-red-500 osztály)
      const errorElements = container.querySelectorAll('[data-error="true"], p.text-red-500');
      for (const el of errorElements) {
        if (el.textContent.trim()) {
          const rect = el.getBoundingClientRect();
          const scrollY = window.scrollY + rect.top - HEADER_OFFSET - 20;
          window.scrollTo({
            top: Math.max(0, scrollY),
            behavior: prefersReduced ? 'auto' : 'smooth',
          });
          // Fókusz a hozzá tartozó első mezőre (preventScroll: nem nyit billentyűzetet)
          const fieldContainer = el.closest('.space-y-1.5, .space-y-2');
          if (fieldContainer) {
            const field = fieldContainer.querySelector('input, textarea, select');
            if (field) {
              try { field.focus({ preventScroll: true }); } catch (e) { /* noop */ }
            }
          }
          return;
        }
      }

      // Fallback: konténer tetejére
      const rect = container.getBoundingClientRect();
      const scrollY = window.scrollY + rect.top - HEADER_OFFSET;
      window.scrollTo({
        top: Math.max(0, scrollY),
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    });
  }, []);

  return { transitioningRef, scrollToFirstError };
}