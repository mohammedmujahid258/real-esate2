import { useRef } from 'react';
import { MapPin, BedDouble, Bath, Maximize } from 'lucide-react';
import { useCardReveal } from '../hooks/useCardReveal';
import { useSectionReveal } from '../hooks/useSectionReveal';

const FILTER_TABS = ['All', 'Villas', 'Penthouses', 'Apartments'];

export default function FeaturedProperties({
  properties,
  activeType,
  activeCity,
  activeBudget,
  onSelectType,
  onResetFilters,
  onOpenModal,
}) {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  useSectionReveal(sectionRef, {
    headingSelector: '.eyebrow, .section-title, .filter-tabs',
    paragraphSelector: '',
    imageSelector: '.property-card__media',
    bgParallax: true,
  });
  useCardReveal(gridRef, '.property-card', [properties]);

  const showStatusBar = activeCity !== 'All' || activeBudget !== 'All';

  return (
    <section
      id="properties"
      ref={sectionRef}
      className="section section--obsidian section--properties-bg"
    >
      <div className="container">
        <div className="section-header">
          <div>
            <span className="eyebrow">Curated Portfolio</span>
            <h2 className="section-title">Featured Residences</h2>
          </div>

          <div className="filter-tabs">
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => onSelectType(tab)}
                className={`filter-tab ${activeType === tab ? 'filter-tab--active' : ''}`}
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
                      e.currentTarget.src = `https://placehold.co/800x600/15171C/D8B480?text=${encodeURIComponent(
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
                        <BedDouble size={14} className="icon-gold" /> {p.beds} Beds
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
