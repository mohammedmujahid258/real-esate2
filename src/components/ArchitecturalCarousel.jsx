import { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Heart, Search } from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import { useSectionReveal } from '../hooks/useSectionReveal';
import GoldCurvesBg from './GoldCurvesBg';

const SLIDES = [
  {
    id: 'apex-exterior',
    category: 'APEX TOWER',
    title: 'Skyline Exterior',
    subtitle: 'Glass, stone and cantilevered terraces rising above the skyline.',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=85',
    propertyIndex: 5,
    objectPosition: '50% 45%',
    imageScale: 1,
  },
  {
    id: 'apex-pavilion',
    category: 'Signature Residence',
    title: 'The Pavilion Villa',
    subtitle: 'Double-height living spaces with private landscaped courtyards.',
    image: PROPERTIES[0].image,
    propertyIndex: 0,
    objectPosition: '55% 50%',
    imageScale: 1,
  },
  {
    id: 'apex-penthouse',
    category: 'Collection Focus',
    title: 'Skyline Penthouse',
    subtitle: 'Explore panoramic horizons through light, stone and form.',
    image: PROPERTIES[1].image,
    propertyIndex: 1,
    objectPosition: '48% 42%',
    imageScale: 1,
  },
  {
    id: 'apex-interiors',
    category: 'Interior Craft',
    title: 'Atrium Living',
    subtitle: 'Warm timber accents, natural daylight and serene proportions.',
    image: '/aurelia-standard-interior.jpg',
    propertyIndex: 2,
    objectPosition: '50% 55%',
    imageScale: 1,
  },
  {
    id: 'apex-progress',
    category: 'Construction Progress',
    title: 'Structural Rise',
    subtitle: 'Precision-engineered tower floors and acoustic facade glazing.',
    image: PROPERTIES[3].image,
    propertyIndex: 3,
    objectPosition: '52% 48%',
    imageScale: 1,
  },
];

function getCircularOffset(index, active, total) {
  let diff = index - active;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export default function ArchitecturalCarousel({ onOpenModal }) {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(2);
  const [liked, setLiked] = useState({});

  useSectionReveal(sectionRef, {
    headingSelector: '.carousel-pill-nav',
    paragraphSelector: '',
    imageSelector: '',
    blockSelector: '.carousel-stage, .carousel-controls-bar',
  });

  const prev = () => setActive((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setActive((i) => (i + 1) % SLIDES.length);

  const toggleLike = () => {
    const id = SLIDES[active].id;
    setLiked((prevMap) => ({ ...prevMap, [id]: !prevMap[id] }));
  };

  const activeSlide = SLIDES[active];

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className="section carousel-section dark-curves-sec"
      aria-label="APEX TOWER Architectural Showcase"
    >
      <GoldCurvesBg variant="sweeping" />

      <div className="container carousel-inner">
        {/* Floating Pill Sub-Navbar */}
        <div className="carousel-pill-nav" role="tablist" aria-label="Showcase categories">
          {SLIDES.slice(0, 4).map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={active === idx}
              onClick={() => setActive(idx)}
              className={`carousel-pill-nav__item ${
                active === idx ? 'carousel-pill-nav__item--active' : ''
              }`}
            >
              {slide.title}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setActive(4)}
            className={`carousel-pill-nav__item carousel-pill-nav__search ${
              active === 4 ? 'carousel-pill-nav__item--active' : ''
            }`}
          >
            <Search size={14} strokeWidth={1.6} />
            <span>Progress</span>
          </button>
        </div>

        {/* 3D Curved Perspective Carousel */}
        <div className="carousel-stage">
          {SLIDES.map((slide, idx) => {
            const offset = getCircularOffset(idx, active, SLIDES.length);
            const isCenter = offset === 0;
            const posClass =
              offset === 0
                ? 'carousel-card--center'
                : offset === -1
                ? 'carousel-card--left1'
                : offset === 1
                ? 'carousel-card--right1'
                : offset < -1
                ? 'carousel-card--left2'
                : 'carousel-card--right2';

            return (
              <div
                key={slide.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  if (isCenter) {
                    const prop = PROPERTIES[slide.propertyIndex];
                    if (prop && onOpenModal) onOpenModal(prop);
                  } else {
                    setActive(idx);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (isCenter) {
                      const prop = PROPERTIES[slide.propertyIndex];
                      if (prop && onOpenModal) onOpenModal(prop);
                    } else {
                      setActive(idx);
                    }
                  }
                }}
                className={`carousel-card ${posClass}`}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  loading="lazy"
                  style={{
                    objectPosition: slide.objectPosition,
                    transform: `scale(${isCenter ? slide.imageScale : 1})`,
                  }}
                  className="carousel-card__img"
                />
                <div className="carousel-card__scrim" />
                <div className="carousel-card__body">
                  <span className="carousel-card__cat">{slide.category}</span>
                  <h3 className="carousel-card__title">{slide.title}</h3>
                  {isCenter && (
                    <>
                      <p className="carousel-card__sub">{slide.subtitle}</p>
                      <span className="carousel-card__btn">View Residence</span>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Navigation Pill & Pagination Dots */}
        <div className="carousel-footer">
          <div className="carousel-controls-bar">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="carousel-ctrl-btn"
            >
              <ChevronLeft size={16} strokeWidth={1.6} />
            </button>
            <span className="carousel-ctrl-divider" aria-hidden="true" />
            <span className="carousel-ctrl-label">{activeSlide.category}</span>
            <button
              type="button"
              onClick={toggleLike}
              aria-label="Save residence"
              className={`carousel-like-btn ${
                liked[activeSlide.id] ? 'carousel-like-btn--active' : ''
              }`}
            >
              <Heart
                size={15}
                strokeWidth={1.6}
                fill={liked[activeSlide.id] ? 'currentColor' : 'none'}
              />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="carousel-ctrl-btn"
            >
              <ChevronRight size={16} strokeWidth={1.6} />
            </button>
          </div>

          <div className="carousel-dots" role="tablist" aria-label="Slide pagination">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to ${s.title}`}
                onClick={() => setActive(idx)}
                className={`carousel-dot ${
                  idx === active ? 'carousel-dot--active' : ''
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
