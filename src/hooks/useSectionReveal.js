import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animates section headings (fade-up), paragraphs (fade-in), images (zoom-in),
 * content blocks, and subtle background parallax across all sections.
 */
export function useSectionReveal(sectionRef, options = {}) {
  const {
    headingSelector = '.eyebrow, .section-title',
    paragraphSelector = '.why-content__lead, .consultation-box__sub',
    imageSelector = '',
    blockSelector = '',
    bgParallax = false,
  } = options;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const headings = headingSelector
        ? gsap.utils.toArray(headingSelector, section)
        : [];
      if (headings.length) {
        gsap.fromTo(
          headings,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
              invalidateOnRefresh: true,
            },
          }
        );
      }

      const paragraphs = paragraphSelector
        ? gsap.utils.toArray(paragraphSelector, section)
        : [];
      if (paragraphs.length) {
        gsap.fromTo(
          paragraphs,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            delay: 0.08,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
              invalidateOnRefresh: true,
            },
          }
        );
      }

      const images = imageSelector
        ? gsap.utils.toArray(imageSelector, section)
        : [];
      if (images.length) {
        images.forEach((img) => {
          const imgTl = gsap.timeline({
            scrollTrigger: {
              trigger: img,
              start: 'top 92%',
              end: 'bottom top',
              scrub: 0.9,
              invalidateOnRefresh: true,
            },
          });
          imgTl
            .fromTo(
              img,
              { scale: 1.0 },
              { scale: 1.06, ease: 'sine.inOut', duration: 0.65 }
            )
            .to(img, { scale: 1.02, ease: 'sine.out', duration: 0.35 });
        });
      }

      const blocks = blockSelector
        ? gsap.utils.toArray(blockSelector, section)
        : [];
      if (blocks.length) {
        gsap.fromTo(
          blocks,
          { opacity: 0, y: 40, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 86%',
              toggleActions: 'play none none reverse',
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (bgParallax) {
        gsap.fromTo(
          section,
          { backgroundPosition: '50% 20%' },
          {
            backgroundPosition: '50% 80%',
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    }, sectionRef);

    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [
    sectionRef,
    headingSelector,
    paragraphSelector,
    imageSelector,
    blockSelector,
    bgParallax,
  ]);
}
