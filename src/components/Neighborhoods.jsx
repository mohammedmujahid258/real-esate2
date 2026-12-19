import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { NEIGHBORHOODS } from '../data/properties';
import { useSectionReveal } from '../hooks/useSectionReveal';

const ENCLAVE_DETAILS = {
  Hyderabad: {
    desc: 'A blend of heritage, innovation, and refined living.',
    value: '₹8.5 Cr',
    appreciation: '12%',
  },
  Mumbai: {
    desc: 'Iconic sea-facing promenades and private coastal penthouses.',
    value: '₹14.2 Cr',
    appreciation: '14%',
  },
  Bengaluru: {
    desc: 'Tree-lined avenues and sunlit courtyard villas in Indiranagar.',
    value: '₹4.8 Cr',
    appreciation: '11%',
  },
  Gurugram: {
    desc: 'Championship fairway residences along Golf Course Road.',
    value: '₹9.1 Cr',
    appreciation: '13%',
  },
};

export default function Neighborhoods({ onSelectCity }) {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useSectionReveal(sectionRef, {
    headingSelector: '.eyebrow, .section-title',
    paragraphSelector: '.enclave-panel__desc',
    imageSelector: '.enclave-showcase__img',
  });

  const current = NEIGHBORHOODS[activeIdx];
  const extra = ENCLAVE_DETAILS[current.city] || {};

  const prev = () =>
    setActiveIdx((i) => (i - 1 + NEIGHBORHOODS.length) % NEIGHBORHOODS.length);
  const next = () =>
    setActiveIdx((i) => (i + 1) % NEIGHBORHOODS.length);

  return (
    <section id="neighborhoods" ref={sectionRef} className="section section--charcoal">
      <div className="container">
        <div className="enclave-topbar">
          <div>
            <span className="eyebrow">Explore by Location</span>
            <h2 className="section-title">Prime Neighborhoods</h2>
          </div>

          <div className="enclave-pills">
            {NEIGHBORHOODS.map((n, idx) => (
              <button
                key={n.city}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`enclave-pill ${
                  idx === activeIdx ? 'enclave-pill--active' : ''
                }`}
              >
                <MapPin size={13} />
                {n.region === 'Delhi NCR' ? 'Delhi NCR' : n.city}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onSelectCity(current.city)}
            className="enclave-view-all"
          >
            View {current.name} <ArrowUpRight size={14} />
          </button>
        </div>

        <div className="enclave-showcase">
          <div className="enclave-showcase__media">
            <img
              src={current.image}
              alt={`${current.name}, ${current.region}`}
              loading="lazy"
              className="enclave-showcase__img"
            />
            <div className="enclave-showcase__fade" />
          </div>

          <div className="enclave-panel">
            <div>
              <span className="enclave-panel__region">{current.region}</span>
              <h3 className="enclave-panel__title">{current.name}</h3>
              <p className="enclave-panel__desc">{extra.desc}</p>

              <div className="enclave-metrics">
                <div>
                  <div className="enclave-metrics__val">
                    {current.listings.split(' ')[0]}
                  </div>
                  <div className="enclave-metrics__label">Exclusive Listings</div>
                </div>
                <div>
                  <div className="enclave-metrics__val">{extra.value}</div>
                  <div className="enclave-metrics__label">Avg. Property Value</div>
                </div>
                <div>
                  <div className="enclave-metrics__val">{extra.appreciation}</div>
                  <div className="enclave-metrics__label">YoY Appreciation</div>
                </div>
              </div>
            </div>

            <div className="enclave-controls">
              <button
                type="button"
                onClick={() => onSelectCity(current.city)}
                className="btn btn--outline-gold"
              >
                Filter Residences
                <ArrowUpRight size={14} />
              </button>
              <div className="enclave-arrows">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous neighborhood"
                  className="circle-arrow"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next neighborhood"
                  className="circle-arrow"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
