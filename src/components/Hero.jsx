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
  const frameRef = useRef(null);
  const headlineRef = useRef(null);
  const dockRef = useRef(null);
  const progressBarRef = useRef(null);
  const [videoSrc] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 768
      ? '/hero-combined-mobile.mp4'
      : '/hero-combined.mp4'
  );

  // Carefully timed cinematic opening reveal on mount
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray('.hero__line-inner', heroEl);
      const meta = gsap.utils.toArray('.hero__eyebrow-row, .hero__dock', heroEl);

      gsap.fromTo(
        lines,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.11,
          ease: 'power3.out',
          delay: 0.12,
        }
      );

      gsap.fromTo(
        meta,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power2.out',
          delay: 0.35,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Scroll-synchronized video scrubbing & multi-layer architectural depth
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
              onUpdate: (self) => {
                if (progressBarRef.current) {
                  progressBarRef.current.style.transform = `scaleX(${self.progress})`;
                }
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
            parallaxRef.current,
            { yPercent: 0 },
            {
              yPercent: isDesktop ? 4 : 2,
              ease: 'none',
              duration: 1,
            },
            0
          )
            .fromTo(
              frameRef.current,
              { opacity: 0.85, scale: 1 },
              {
                opacity: 0.35,
                scale: 1.02,
                ease: 'none',
                duration: 1,
              },
              0
            )
            .fromTo(
              scrimRef.current,
              { opacity: 0.78 },
              {
                opacity: 0.94,
                ease: 'none',
                duration: 1,
              },
              0
            )
            .fromTo(
              headlineRef.current,
              { y: 0, opacity: 1 },
              {
                y: isDesktop ? -34 : -18,
                opacity: 0.35,
                ease: 'none',
                duration: 1,
              },
              0
            )
            .fromTo(
              dockRef.current,
              { y: 0, opacity: 1 },
              {
                y: isDesktop ? -14 : -8,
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
        frameRef={frameRef}
      />

      <div className="hero__rail" aria-hidden="true">
        <span className="hero__rail-item hero__rail-item--active">01</span>
        <span className="hero__rail-item">02</span>
        <span className="hero__rail-item">03</span>
        <span className="hero__rail-item">04</span>
      </div>

      <div className="container hero__stage">
        <div className="hero__eyebrow-row">
          <span className="eyebrow">APEX TOWER · PRIVATE COLLECTION</span>
          <span className="hero__edition-tag">48 FLOORS · SKYLINE RESIDENCES</span>
        </div>

        <div className="hero__headline-wrap" ref={headlineRef}>
          <h1 className="hero__title">
            <span className="hero__line">
              <span className="hero__line-inner">Residences of</span>
            </span>
            <span className="hero__line">
              <span className="hero__line-inner">Architectural</span>
            </span>
            <span className="hero__line">
              <span className="hero__line-inner hero__title-accent">
                Distinction
              </span>
            </span>
          </h1>
        </div>

        <div className="hero__dock" ref={dockRef}>
          <div className="hero__dock-left">
            <p className="hero__subtitle">
              Curated luxury homes, private estates, and signature residences
              across India’s most coveted neighborhoods.
            </p>
            <div className="hero__actions">
              <a href="#properties" className="btn btn--gold btn--pill">
                Explore Residences
                <ArrowUpRight size={15} />
              </a>
              <a href="#showcase" className="hero__film-link">
                <span className="hero__film-icon">
                  <Play size={12} strokeWidth={1.6} />
                </span>
                <span>Watch the Film</span>
                <span className="hero__film-time">1:28</span>
              </a>
            </div>
          </div>

          <div className="hero__scroll-cue" aria-hidden="true">
            <span className="hero__scroll-label">SCROLL TO ASCEND</span>
            <div className="hero__scroll-track">
              <span className="hero__scroll-fill" ref={progressBarRef} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
