import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Play } from 'lucide-react';
import HeroVideoBackground from './HeroVideoBackground';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);
  const videoRef = useRef(null);
  const parallaxRef = useRef(null);
  const scrimRef = useRef(null);
  const contentRef = useRef(null);
  const [videoSrc] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768
      ? '/hero-combined-mobile.mp4'
      : '/hero-combined.mp4'
  );

  useEffect(() => {
    const video = videoRef.current;
    const heroEl = heroRef.current;
    if (!video || !heroEl) return;

    let mm;
    let rafId = null;

    const setupScrollVideo = () => {
      if (mm) mm.revert();

      video.pause();
      const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;

      mm = gsap.matchMedia();

      mm.add(
        {
          isDesktop: '(min-width: 769px)',
          isMobile: '(max-width: 768px)',
          reduceMotion: '(prefers-reduced-motion: reduce)',
        },
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions;
          if (reduceMotion) return;

          const playhead = { time: 0 };
          let pendingTime = null;

          const syncFrame = () => {
            rafId = null;
            if (pendingTime === null || !video) return;
            if (!video.seeking && Math.abs(video.currentTime - pendingTime) > 0.015) {
              video.currentTime = pendingTime;
            }
          };

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: heroEl,
              start: 'top top',
              end: () => `+=${Math.round(window.innerHeight * (isDesktop ? 1.8 : 1.4))}`,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              scrub: 0.35,
              invalidateOnRefresh: true,
              onUpdate: () => {
                if (!duration) return;
                pendingTime = Math.min(Math.max(playhead.time, 0), duration);
                if (!rafId) {
                  rafId = requestAnimationFrame(syncFrame);
                }
              },
            },
          });

          if (duration > 0) {
            tl.to(
              playhead,
              {
                time: duration,
                ease: 'none',
                duration: 1,
              },
              0
            );
          }

          tl.fromTo(
            scrimRef.current,
            { opacity: 0.72 },
            {
              opacity: 0.9,
              ease: 'none',
              duration: 1,
            },
            0
          ).fromTo(
            contentRef.current,
            { y: 0, opacity: 1 },
            {
              y: isDesktop ? -24 : -12,
              opacity: 0.55,
              ease: 'none',
              duration: 1,
            },
            0
          );
        },
        heroRef
      );

      ScrollTrigger.refresh();
    };

    if (video.readyState >= 1) {
      setupScrollVideo();
    } else {
      video.addEventListener('loadedmetadata', setupScrollVideo, { once: true });
    }

    return () => {
      video.removeEventListener('loadedmetadata', setupScrollVideo);
      if (rafId) cancelAnimationFrame(rafId);
      if (mm) mm.revert();
    };
  }, [videoSrc]);

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <HeroVideoBackground
        src={videoSrc}
        poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=85"
        videoRef={videoRef}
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
