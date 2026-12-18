import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Staggered one-by-one card reveal synchronized with scroll (works on desktop & mobile, both directions).
 */
export function useCardReveal(containerRef, selector, deps = []) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const cards = gsap.utils.toArray(selector, container);
    if (!cards.length) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion) {
      gsap.set(cards, { opacity: 1, y: 0, scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(cards, { opacity: 0, y: 44, scale: 0.94 });

      ScrollTrigger.batch(cards, {
        start: 'top 92%',
        interval: 0.1,
        batchMax: 4,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.72,
            stagger: 0.12,
            ease: 'power3.out',
            overwrite: 'auto',
          }),
        onLeaveBack: (batch) =>
          gsap.to(batch, {
            opacity: 0,
            y: 44,
            scale: 0.94,
            duration: 0.45,
            stagger: 0.06,
            ease: 'power2.in',
            overwrite: 'auto',
          }),
      });
    }, containerRef);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
