import { useRef, useState } from 'react';
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  ArrowUpRight,
  ArrowRight,
} from 'lucide-react';
import { useCardReveal } from '../hooks/useCardReveal';
import { useSectionReveal } from '../hooks/useSectionReveal';

const FILTER_TABS = ['All', 'Villas', 'Penthouses', 'Apartments'];

export default function FeaturedProperties({
  properties,
  allProperties = properties,
  activeType,
  activeCity,
  activeBudget,
  onSelectType,
  onResetFilters,
  onOpenModal,
}) {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  useSectionReveal(sectionRef, {
    headingSelector: '.eyebrow, .section-title, .filter-tabs',
    paragraphSelector: '.featured-split__desc',
    imageSelector: '.featured-split__img, .property-card__media',
  });
  useCardReveal(gridRef, '.property-card', [properties]);

  const spotlightList = allProperties.slice(0, 3);
  const activeSpotlight =
    spotlightList[spotlightIndex % spotlightList.length] || spotlightList[0];
  const secondarySpotlights = spotlightList
    .map((item, idx) => ({ item, idx }))
    .filter(({ idx }) => idx !== spotlightIndex % spotlightList.length);

  const showStatusBar = activeCity !== 'All' || activeBudget !== 'All';

  return (
    <section id="properties" ref={sectionRef} className="section section--charcoal">
      <div className="container">
        {/* Editorial Featured Residence Split (Reference Inspired) */}
        {activeSpotlight && (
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
                <span className="featured-split__num" aria-hidden="true">
                  0{(spotlightIndex % spotlightList.length) + 1}
                </span>
              </div>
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
                  onClick={() => setSpotlightIndex(idx)}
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
        )}

        {/* Portfolio Filter & Grid */}
        <div className="section-header portfolio-header">
          <div>
            <span className="eyebrow">Curated Portfolio</span>
            <h2 className="section-title">All Residences</h2>
          </div>

          <div className="filter-tabs">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => onSelectType(tab)}
                className={`filter-tab ${
                  activeType === tab ? 'filter-tab--active' : ''
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {showStatusBar && (
          <div className="search-status">
            <span>
              Showing {properties.length} residence(s){' '}
              {activeCity !== 'All' ? `in ${activeCity}` : ''}
            </span>
            <button
              type="button"
              onClick={onResetFilters}
              className="search-status__reset"
            >
              Reset Filters
            </button>
          </div>
        )}

        <div className="properties-grid" ref={gridRef}>
          {properties.length === 0 ? (
            <div className="empty-state">
              <p className="empty-state__title">
                No residences match your current criteria.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="btn btn--gold btn--pill"
              >
                View All Residences
              </button>
            </div>
          ) : (
            properties.map((p) => (
              <article key={p.id} className="property-card">
                <div className="property-card__media">
                  <img
                    src={p.image}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = `https://placehold.co/800x600/171715/C9A36B?text=${encodeURIComponent(
                        p.title
                      )}`;
                    }}
                    alt={p.title}
                    className="property-card__img"
                  />
                  <div className="property-card__type">{p.type}</div>
                  <div className="property-card__price">{p.priceLabel}</div>
                </div>

                <div className="property-card__body">
                  <div>
                    <h3 className="property-card__title">{p.title}</h3>
                    <p className="property-card__loc">
                      <MapPin size={14} className="icon-gold" /> {p.location}
                    </p>

                    <div className="property-card__specs">
                      <span>
                        <BedDouble size={14} className="icon-gold" /> {p.beds}{' '}
                        Beds
                      </span>
                      <span>
                        <Bath size={14} className="icon-gold" /> {p.baths} Baths
                      </span>
                      <span>
                        <Maximize size={14} className="icon-gold" /> {p.sqft}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenModal(p)}
                    className="btn btn--outline-gold property-card__cta"
                  >
                    View Details
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
