import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/properties';
import { useSectionReveal } from '../hooks/useSectionReveal';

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
      <div className="container">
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
                <ArrowLeft size={16} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="circle-arrow"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          <div className="stories-quote">
            <Quote size={36} className="stories-quote__icon" />
            <p className="stories-quote__text">{current.quote}</p>
            <div className="stories-quote__meta">
              <span className="stories-quote__line" />
              <div>
                <p className="stories-quote__author">{current.author}</p>
                <p className="stories-quote__loc">{current.location}</p>
              </div>
            </div>
          </div>

          <div className="stories-media">
            <img
              src="/aurelia-standard-interior.jpg"
              alt="Luxury residence living room"
              loading="lazy"
              className="stories-media__img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
