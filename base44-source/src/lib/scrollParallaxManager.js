/**
 * Központi scroll-parallax manager.
 * Egyetlen requestAnimationFrame ciklus szolgál ki minden regisztrált képpéldányt.
 * Csak a viewport közelében lévő képek kapnak frissítést.
 */

const instances = new Set();
let rafId = null;

function tick() {
  const vh = window.innerHeight;
  instances.forEach((inst) => {
    if (inst.visible && inst.update) {
      inst.update(vh);
    }
  });
  rafId = requestAnimationFrame(tick);
}

export function registerParallax(instance) {
  instances.add(instance);
  if (rafId === null) {
    rafId = requestAnimationFrame(tick);
  }
}

export function unregisterParallax(instance) {
  instances.delete(instance);
  if (instances.size === 0 && rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
}