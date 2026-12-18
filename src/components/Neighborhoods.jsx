import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { NEIGHBORHOODS } from '../data/properties';
import { useCardReveal } from '../hooks/useCardReveal';
import { useSectionReveal } from '../hooks/useSectionReveal';

export default function Neighborhoods({ onSelectCity }) {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  useSectionReveal(sectionRef, {
    headingSelector: '.eyebrow, .section-title',
    paragraphSelector: '',
    imageSelector: '',
    bgParallax: true,
  });
  useCardReveal(gridRef, '.neighborhood-card');

  return (
    <section
      id="neighborhoods"
      ref={sectionRef}
      className="section section--obsidian section--wave-bg"
    >
      <div className="container">
        <div className="section-center-head">
          <span className="eyebrow">Prestigious Enclaves</span>
          <h2 className="section-title">Prime Neighborhoods</h2>
        </div>

        <div className="neighborhoods-grid" ref={gridRef}>
          {NEIGHBORHOODS.map((n) => (
            <div
              key={n.city}
              role="button"
              tabIndex={0}
              onClick={() => onSelectCity(n.city)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectCity(n.city);
                }
              }}
              className="neighborhood-card"
            >
              <img
                src={n.image}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = `https://placehold.co/800x1000/15171C/D8B480?text=${encodeURIComponent(
                    n.name
                  )}`;
                }}
                alt={`${n.name}, ${n.region}`}
                className="neighborhood-card__img"
              />
              <div className="neighborhood-card__overlay" />
              <div className="neighborhood-card__info">
                <span className="neighborhood-card__region">{n.region}</span>
                <h3 className="neighborhood-card__name">{n.name}</h3>
                <p className="neighborhood-card__listings">
                  <span>{n.listings}</span>
                  <ArrowRight size={14} className="neighborhood-card__arrow" />
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
