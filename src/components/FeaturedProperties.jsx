import { useRef } from 'react';
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  ArrowUpRight,
} from 'lucide-react';
import { useSectionReveal } from '../hooks/useSectionReveal';
import { useCardReveal } from '../hooks/useCardReveal';
import GoldCurvesBg from './GoldCurvesBg';

// Logical architectural progression: Ground Villas -> Mid-Rise Residences -> Sky Penthouses
const SEQUENCE_IDS = [1, 3, 5, 4, 6, 2];
const STAGE_LABELS = [
  '01 • Ground Villa',
  '02 • Courtyard Living',
  '03 • Boutique Residence',
  '04 • Elevated Floor',
  '05 • Terrace Penthouse',
  '06 • Sky Summit',
];

export default function FeaturedProperties({
  properties,
  spotlightIndex,
  onChangeSpotlight,
  onSelectResidence,
  onOpenModal,
}) {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useSectionReveal(sectionRef, {
    headingSelector: '.eyebrow, .featured-split__title',
    paragraphSelector: '.featured-split__desc',
    imageSelector: '',
  });
  useCardReveal(gridRef, '.sequence-card');

  const orderedList = SEQUENCE_IDS.map((id) =>
    properties.find((p) => p.id === id)
  ).filter(Boolean);

  if (!orderedList.length) return null;

  const total = orderedList.length;
  const currentIdx = ((spotlightIndex % total) + total) % total;
  const activeSpotlight = orderedList[currentIdx];

  return (
    <section id="properties" ref={sectionRef} className="featured-section">
      <GoldCurvesBg />
      <div className="container featured-inner">
        <div className="featured-uniform-layout">
          <div
            key={`info-${activeSpotlight.id}`}
            className="featured-split__info slide-fade-in"
          >
            <div>
              <span className="eyebrow eyebrow--dark">
                {STAGE_LABELS[currentIdx]}
              </span>
              <h2 className="featured-split__title">{activeSpotlight.title}</h2>
              <p className="featured-split__loc">
                <MapPin size={14} className="icon-gold" />
                {activeSpotlight.location}
              </p>

              <div className="featured-split__specs">
                <span>
                  <BedDouble size={14} /> {activeSpotlight.beds} Beds
                </span>
                <span>
                  <Bath size={14} /> {activeSpotlight.baths} Baths
                </span>
                <span>
                  <Maximize size={14} /> {activeSpotlight.sqft}
                </span>
              </div>

              <p className="featured-split__desc">
                {activeSpotlight.description}
              </p>
            </div>

            <div className="featured-split__footer">
              <button
                type="button"
                onClick={() => onOpenModal(activeSpotlight)}
                className="btn btn--charcoal btn--pill"
              >
                View Details
                <ArrowUpRight size={14} />
              </button>
            </div>
            <span className="featured-split__num" aria-hidden="true">
              0{currentIdx + 1}
            </span>
          </div>

          <div
            className="page2-uniform-grid"
            ref={gridRef}
            aria-label="Architectural residence sequence"
          >
            {orderedList.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  onSelectResidence
                    ? onSelectResidence(item, idx)
                    : onChangeSpotlight(idx)
                }
                className={`sequence-card ${
                  idx === currentIdx ? 'sequence-card--active' : ''
                }`}
              >
                <div className="sequence-card__media">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="sequence-card__img"
                  />
                </div>
                <div className="sequence-card__meta">
                  <span className="sequence-card__num">0{idx + 1}</span>
                  <span className="sequence-card__title">{item.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
