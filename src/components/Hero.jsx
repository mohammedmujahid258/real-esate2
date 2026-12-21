import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Play } from 'lucide-react';
import HeroVideoBackground from './HeroVideoBackground';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);
  const parallaxRef = useRef(null);
  const scrimRef = useRef(null);
  const contentRef = useRef(null);
  const [videoSrc] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768
      ? '/hero-combined-mobile.mp4'
      : '/hero-combined.mp4'
  );

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 769px)',
        isMobile: '(max-width: 768px)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions;
        if (reduceMotion) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          parallaxRef.current,
          { yPercent: -2, scale: 1.04 },
          {
            yPercent: isDesktop ? 10 : 5,
            scale: isDesktop ? 1.14 : 1.09,
            ease: 'none',
          },
          0
        )
          .fromTo(
            scrimRef.current,
            { opacity: 0.72 },
            {
              opacity: 0.94,
              ease: 'none',
            },
            0
          )
          .fromTo(
            contentRef.current,
            { y: 0, opacity: 1 },
            {
              y: isDesktop ? -28 : -14,
              opacity: 0.45,
              ease: 'none',
            },
            0
          );
      },
      heroRef
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <HeroVideoBackground
        src={videoSrc}
        poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=85"
        parallaxRef={parallaxRef}
        scrimRef={scrimRef}
      />

      <div className="hero__rail" aria-hidden="true">
        <span className="hero__rail-item hero__rail-item--active">01</span>
        <span className="hero__rail-item">02</span>
        <span className="hero__rail-item">03</span>
        <span className="hero__rail-item">04</span>
      </div>

      <div className="container hero__content" ref={contentRef}>
        <div className="hero__copy animate-fade-up">
          <span className="eyebrow">LUXURY REAL ESTATE ADVISORY</span>
          <h1 className="hero__title">
            Residences of <br />
            Architectural <br />
            <span className="hero__title-accent">Distinction</span>
          </h1>
          <p className="hero__subtitle">
            Curated luxury homes, private estates, and signature residences
            across India’s most coveted neighborhoods.
          </p>
          <div className="hero__actions">
            <a href="#properties" className="btn btn--gold btn--pill">
              Explore Residences
              <ArrowUpRight size={15} />
            </a>
            <a href="#properties" className="hero__film-link">
              <span className="hero__film-icon">
                <Play size={12} strokeWidth={1.6} />
              </span>
              <span>Watch the Film</span>
              <span className="hero__film-time">1:28</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
