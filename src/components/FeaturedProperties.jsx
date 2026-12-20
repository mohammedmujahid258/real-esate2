import { useRef } from 'react';
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  ArrowUpRight,
  ArrowRight,
} from 'lucide-react';
import { useSectionReveal } from '../hooks/useSectionReveal';
import GoldCurvesBg from './GoldCurvesBg';

export default function FeaturedProperties({
  properties,
  spotlightIndex,
  onChangeSpotlight,
  onOpenModal,
}) {
  const sectionRef = useRef(null);

  useSectionReveal(sectionRef, {
    headingSelector: '.eyebrow, .featured-split__title',
    paragraphSelector: '.featured-split__desc',
    imageSelector: '.featured-split__img',
  });

  const spotlightList = properties.slice(0, 3);
  const currentIdx = spotlightIndex % spotlightList.length;
  const activeSpotlight = spotlightList[currentIdx] || spotlightList[0];
  const secondarySpotlights = spotlightList
    .map((item, idx) => ({ item, idx }))
    .filter(({ idx }) => idx !== currentIdx);

  if (!activeSpotlight) return null;

  return (
    <section id="properties" ref={sectionRef} className="featured-section">
      <GoldCurvesBg />
      <div className="container featured-inner">
        <div className="featured-split">
        <div className="featured-split__info">
          <div>
            <span className="eyebrow eyebrow--dark">Featured Residence</span>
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

            <p className="featured-split__desc">{activeSpotlight.description}</p>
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

        <div className="featured-split__media">
          <img
            src={activeSpotlight.image}
            alt={activeSpotlight.title}
            className="featured-split__img"
          />
        </div>

        <div className="featured-split__stack">
          {secondarySpotlights.map(({ item, idx }) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onChangeSpotlight(idx)}
              className="featured-mini"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="featured-mini__img"
              />
              <div className="featured-mini__overlay" />
              <div className="featured-mini__content">
                <div>
                  <span className="featured-mini__num">0{idx + 1}</span>
                  <h3 className="featured-mini__title">{item.title}</h3>
                  <p className="featured-mini__loc">
                    <MapPin size={12} className="icon-gold" /> {item.location}
                  </p>
                </div>
                <span className="circle-arrow" aria-hidden="true">
                  <ArrowRight size={15} />
                </span>
              </div>
            </button>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
