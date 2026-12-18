import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, MapPin, Home, IndianRupee, Search } from 'lucide-react';
import HeroVideoBackground from './HeroVideoBackground';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ onSearch }) {
  const [location, setLocation] = useState('All');
  const [type, setType] = useState('All');
  const [budget, setBudget] = useState('All');

  const heroRef = useRef(null);
  const parallaxRef = useRef(null);
  const scrimRef = useRef(null);
  const contentRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    gsap.ticker.lagSmoothing(0);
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
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          parallaxRef.current,
          { yPercent: -6, scale: 1.16 },
          {
            yPercent: isDesktop ? 8 : 4,
            scale: isDesktop ? 1.28 : 1.22,
            ease: 'none',
          },
          0
        )
          .fromTo(
            scrimRef.current,
            { opacity: 0.72 },
            {
              opacity: 1,
              ease: 'none',
            },
            0
          )
          .fromTo(
            contentRef.current,
            { y: 0, opacity: 1 },
            {
              y: isDesktop ? -36 : -18,
              opacity: 0.25,
              ease: 'none',
            },
            0
          )
          .fromTo(
            searchRef.current,
            { y: 0, opacity: 1 },
            {
              y: isDesktop ? -16 : -8,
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

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ location, type, budget });
  };

  return (
    <section id="hero" className="hero" ref={heroRef}>
      <HeroVideoBackground
        src="/hero-combined.mp4"
        poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=85"
        parallaxRef={parallaxRef}
        scrimRef={scrimRef}
      />

      <div className="container hero__content" ref={contentRef}>
        <div className="hero__copy animate-fade-up">
          <div className="hero__badge">
            <Sparkles size={14} />
            <span>Private Collection • 2026</span>
          </div>
          <h1 className="hero__title">
            Curated Living in India’s{' '}
            <span className="hero__title-accent">Finest Addresses</span>
          </h1>
          <p className="hero__subtitle">
            Architectural villas, sky-high penthouses, and bespoke residences
            across Hyderabad, Mumbai, Bengaluru, and Delhi NCR.
          </p>
        </div>
      </div>

      <div className="container hero__search-wrap animate-fade-up-delayed" ref={searchRef}>
        <form onSubmit={handleSubmit} className="search-bar">
          <div className="search-field">
            <label htmlFor="search-location" className="search-field__label">
              <MapPin size={12} /> Location
            </label>
            <select
              id="search-location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="search-field__select"
            >
              <option value="All">All Locations</option>
              <option value="Hyderabad">Jubilee Hills, Hyderabad</option>
              <option value="Mumbai">Bandra West, Mumbai</option>
              <option value="Bengaluru">Indiranagar, Bengaluru</option>
              <option value="Gurugram">Golf Course Rd, Gurugram</option>
            </select>
          </div>

          <div className="search-field">
            <label htmlFor="search-type" className="search-field__label">
              <Home size={12} /> Property Type
            </label>
            <select
              id="search-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="search-field__select"
            >
              <option value="All">All Types</option>
              <option value="Villas">Villas</option>
              <option value="Penthouses">Penthouses</option>
              <option value="Apartments">Apartments</option>
            </select>
          </div>

          <div className="search-field">
            <label htmlFor="search-budget" className="search-field__label">
              <IndianRupee size={12} /> Budget Range
            </label>
            <select
              id="search-budget"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="search-field__select"
            >
              <option value="All">Any Budget</option>
              <option value="5">Up to ₹5 Cr</option>
              <option value="10">₹5 Cr – ₹10 Cr</option>
              <option value="20">₹10 Cr+</option>
            </select>
          </div>

          <button type="submit" className="btn btn--gold search-bar__submit">
            <Search size={16} />
            Search Residences
          </button>
        </form>
      </div>
    </section>
  );
}
