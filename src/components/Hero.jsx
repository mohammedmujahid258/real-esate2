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
    gsap.ticker.lagSmoothing(0);
    const video = videoRef.current;
    if (!video) return;

    video.pause();

    let pendingTime = null;
    const applySeek = (t) => {
      const dur = video.duration;
      if (!Number.isFinite(dur) || dur <= 0) return;
      const clamped = Math.max(0, Math.min(dur - 0.04, t));
      if (Math.abs(video.currentTime - clamped) < 0.012) return;
      if (video.seeking) {
        pendingTime = clamped;
        return;
      }
      video.currentTime = clamped;
    };

    const onSeeked = () => {
      if (pendingTime !== null) {
        const next = pendingTime;
        pendingTime = null;
        applySeek(next);
      }
    };

    const onLoadedMetadata = () => {
      video.pause();
      ScrollTrigger.refresh();
    };

    video.addEventListener('seeked', onSeeked);
    video.addEventListener('loadedmetadata', onLoadedMetadata);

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
            end: isDesktop ? '+=200%' : '+=150%',
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            scrub: 0.25,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const dur =
                Number.isFinite(video.duration) && video.duration > 0
                  ? video.duration
                  : 9;
              applySeek(self.progress * dur);
            },
          },
        });

        tl.fromTo(
          parallaxRef.current,
          { yPercent: 0, scale: 1.0 },
          {
            yPercent: isDesktop ? 2 : 1,
            scale: isDesktop ? 1.12 : 1.07,
            ease: 'sine.inOut',
            duration: 0.75,
          },
          0
        )
          .to(
            parallaxRef.current,
            {
              yPercent: isDesktop ? 3 : 1.5,
              scale: isDesktop ? 1.08 : 1.04,
              ease: 'sine.out',
              duration: 0.25,
            },
            0.75
          )
          .fromTo(
            scrimRef.current,
            { opacity: 0.72 },
            {
              opacity: 0.94,
              ease: 'sine.inOut',
              duration: 1,
            },
            0
          )
          .fromTo(
            contentRef.current,
            { y: 0, opacity: 1 },
            {
              y: isDesktop ? -20 : -10,
              opacity: 0.88,
              ease: 'sine.out',
              duration: 1,
            },
            0
          );
      },
      heroRef
    );

    return () => {
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      mm.revert();
    };
  }, []);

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
