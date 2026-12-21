import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/properties';
import { useSectionReveal } from '../hooks/useSectionReveal';
import GoldCurvesBg from './GoldCurvesBg';

export default function Testimonials() {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useSectionReveal(sectionRef, {
    headingSelector: '.eyebrow, .section-title',
    paragraphSelector: '.stories-quote__text',
    imageSelector: '.stories-media__img',
  });

  const current = TESTIMONIALS[activeIdx];
  const prev = () =>
    setActiveIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () =>
    setActiveIdx((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <section id="stories" ref={sectionRef} className="section section--charcoal stories-sec">
      <GoldCurvesBg />
      <div className="stories-bg-media" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"
          alt=""
          loading="lazy"
          className="stories-bg-media__img"
        />
        <div className="stories-bg-media__fade" />
      </div>

      <div className="container stories-inner">
        <div className="stories-grid">
          <div className="stories-head">
            <span className="eyebrow">Client Stories</span>
            <h2 className="section-title">
              Voices of <br />
              Discerning Owners
            </h2>
            <div className="stories-arrows">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="circle-arrow"
              >
                <ArrowLeft size={16} strokeWidth={1.6} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="circle-arrow"
              >
                <ArrowRight size={16} strokeWidth={1.6} />
              </button>
            </div>
          </div>

          <div key={`story-${activeIdx}`} className="stories-quote slide-fade-in">
            <Quote size={36} strokeWidth={1.6} className="stories-quote__icon" />
            <p className="stories-quote__text">{current.quote}</p>
            <div className="stories-quote__meta">
              <span className="stories-quote__line" />
              <div>
                <p className="stories-quote__author">{current.author}</p>
                <p className="stories-quote__loc">{current.location}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
