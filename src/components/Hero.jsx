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

  // Calm, understated entrance fade on mount
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || !contentRef.current) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power2.out',
          delay: 0.1,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Scroll-synchronized video scrubbing & subtle atmospheric depth
  useEffect(() => {
    const video = videoRef.current;
    const heroEl = heroRef.current;
    if (!video || !heroEl) return;

    let mm;
    let rafId = null;

    const setupScrollVideo = () => {
      if (mm) mm.revert();

      video.pause();
      const duration =
        Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;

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
              refreshPriority: 10,
              scrub: 0.4,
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
            { opacity: 0.76 },
            {
              opacity: 0.92,
              ease: 'none',
              duration: 1,
            },
            0
          ).fromTo(
            contentRef.current,
            { y: 0, opacity: 1 },
            {
              y: isDesktop ? -18 : -10,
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

      <div className="container hero__stage" ref={contentRef}>
        <div className="hero__copy">
          <span className="eyebrow">Luxury Real Estate Advisory</span>
          <h1 className="hero__title">
            Residences of <br />
            Architectural{' '}
            <span className="hero__title-accent">Distinction</span>
          </h1>
          <p className="hero__subtitle">
            Curated luxury homes, private estates, and signature residences
            across India’s most coveted neighborhoods.
          </p>
          <div className="hero__actions">
            <a href="#properties" className="btn btn--gold btn--pill">
              Explore Residences
              <ArrowUpRight size={14} />
            </a>
            <a href="#showcase" className="hero__film-link">
              <span className="hero__film-icon">
                <Play size={11} strokeWidth={1.6} />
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
