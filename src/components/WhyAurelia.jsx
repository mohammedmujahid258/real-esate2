import { useRef } from 'react';
import { ShieldCheck, FileCheck2 } from 'lucide-react';
import { useCardReveal } from '../hooks/useCardReveal';
import { useSectionReveal } from '../hooks/useSectionReveal';

const VALUE_PROPS = [
  {
    icon: ShieldCheck,
    title: 'Verified Title Deeds',
    desc: 'Independent legal audit of ownership history, encumbrance certificates, and municipal approvals.',
  },
  {
    icon: FileCheck2,
    title: 'RERA Registered Projects',
    desc: 'Full regulatory transparency with verified RERA documentation for every primary development.',
  },
];

export default function WhyAurelia() {
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  useSectionReveal(sectionRef, {
    headingSelector: '.eyebrow, .section-title',
    paragraphSelector: '.why-content__lead',
    imageSelector: '.why-media__img',
  });
  useCardReveal(listRef, '.value-card');

  return (
    <section id="why-aurelia" ref={sectionRef} className="section section--aurelia-standard">
      {/* Subtle organic contour lines & botanical shadow accents */}
      <svg
        className="aurelia-bg-waves aurelia-bg-waves--tl"
        viewBox="0 0 360 280"
        fill="none"
        aria-hidden="true"
      >
        <path d="M-20 40C60 110 140 20 220 90C280 145 310 60 360 110" stroke="currentColor" strokeWidth="1" />
        <path d="M-20 75C70 145 150 55 230 125C290 180 320 95 370 145" stroke="currentColor" strokeWidth="1" />
        <path d="M-20 110C80 180 160 90 240 160C300 215 330 130 380 180" stroke="currentColor" strokeWidth="1" />
        <path d="M-20 145C90 215 170 125 250 195C310 250 340 165 390 215" stroke="currentColor" strokeWidth="1" />
      </svg>

      <svg
        className="aurelia-bg-waves aurelia-bg-waves--br"
        viewBox="0 0 360 280"
        fill="none"
        aria-hidden="true"
      >
        <path d="M0 240C90 150 170 230 250 140C310 75 340 140 380 90" stroke="currentColor" strokeWidth="1" />
        <path d="M0 270C100 180 180 260 260 170C320 105 350 170 390 120" stroke="currentColor" strokeWidth="1" />
        <path d="M20 295C115 210 195 285 275 195C335 130 365 195 405 145" stroke="currentColor" strokeWidth="1" />
        <path d="M45 315C130 240 210 305 290 220C350 155 380 220 420 170" stroke="currentColor" strokeWidth="1" />
      </svg>

      <svg
        className="aurelia-bg-leaf aurelia-bg-leaf--tr"
        viewBox="0 0 260 260"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M245 10C195 25 145 55 110 105C145 85 185 70 230 62C175 95 135 130 105 175C145 145 190 125 240 115C195 145 160 180 140 225C180 190 215 165 255 155V10Z" />
        <ellipse cx="215" cy="185" rx="45" ry="62" transform="rotate(-18 215 185)" />
      </svg>
      <svg
        className="aurelia-bg-leaf aurelia-bg-leaf--bl"
        viewBox="0 0 260 260"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M15 250C65 235 115 205 150 155C115 175 75 190 30 198C85 165 125 130 155 85C115 115 70 135 20 145C65 115 100 80 120 35C80 70 45 95 5 105V250Z" />
      </svg>

      <div className="container aurelia-standard-inner">
        <div className="why-grid">
          <div className="why-media">
            <div className="why-media__frame">
              <img
                src="/aurelia-standard-interior.jpg"
                loading="lazy"
                alt="Sunlit modern luxury living room interior"
                className="why-media__img"
              />
            </div>
          </div>

          <div className="why-content">
            <span className="eyebrow eyebrow--dark">The Aurelia Standard</span>
            <h2 className="section-title section-title--dark">
              Architectural integrity meets{' '}
              <span className="italic">discreet advisory.</span>
            </h2>
            <p className="why-content__lead">
              Every residence in our portfolio undergoes a rigorous 42-point
              inspection covering architectural provenance, legal clarity, and
              long-term appreciation potential.
            </p>

            <div className="value-list" ref={listRef}>
              {VALUE_PROPS.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="value-card">
                  <div className="value-card__icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="value-card__title">{title}</h3>
                    <p className="value-card__desc">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
