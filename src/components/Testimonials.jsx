import { useRef } from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/properties';
import { useCardReveal } from '../hooks/useCardReveal';
import { useSectionReveal } from '../hooks/useSectionReveal';

export default function Testimonials() {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  useSectionReveal(sectionRef, {
    headingSelector: '.eyebrow, .section-title',
    paragraphSelector: '.testimonial-card__quote',
    imageSelector: '',
    bgParallax: true,
  });
  useCardReveal(gridRef, '.testimonial-card');

  return (
    <section ref={sectionRef} className="section section--obsidian section--wave-bg">
      <div className="container">
        <div className="section-center-head">
          <span className="eyebrow">Client Stories</span>
          <h2 className="section-title">Voices of Discerning Owners</h2>
        </div>

        <div className="testimonials-grid" ref={gridRef}>
          {TESTIMONIALS.map((t) => (
            <div key={t.author} className="testimonial-card">
              <div>
                <Quote size={32} className="testimonial-card__quote-icon" />
                <p className="testimonial-card__quote">{t.quote}</p>
              </div>
              <div className="testimonial-card__author-wrap">
                <p className="testimonial-card__author">{t.author}</p>
                <p className="testimonial-card__loc">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
