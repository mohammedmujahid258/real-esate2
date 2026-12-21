import { useState, useRef } from 'react';
import { Phone, Mail, MapPin, ArrowUpRight, User, Instagram, Linkedin, Globe } from 'lucide-react';
import { useSectionReveal } from '../hooks/useSectionReveal';
import GoldCurvesBg from './GoldCurvesBg';

export default function ConsultationAndFooter({
  selectedResidence,
  onShowToast,
}) {
  const consultRef = useRef(null);
  const footerRef = useRef(null);

  useSectionReveal(consultRef, {
    headingSelector: '.eyebrow, .section-title',
    paragraphSelector: '.consultation-strip__sub',
    imageSelector: '',
    blockSelector: '.consultation-strip',
  });
  useSectionReveal(footerRef, {
    headingSelector: '',
    paragraphSelector: '.footer__desc',
    imageSelector: '',
    blockSelector: '.footer__grid > div',
  });

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setName('');
    setPhone('');
    setEmail('');
    onShowToast(
      'Consultation Confirmed',
      selectedResidence
        ? `Thank you. A Senior Property Advisor will reach out within 2 hours regarding ${selectedResidence.title}.`
        : 'Thank you. A Senior Property Advisor will reach out within 2 hours.'
    );
  };

  return (
    <>
      <section
        id="consultation"
        ref={consultRef}
        className="section section--ivory consultation-sec"
      >
        <svg
          className="consult-bg-waves"
          viewBox="0 0 1200 220"
          fill="none"
          aria-hidden="true"
        >
          <path d="M-40 180C220 90 480 210 760 120C980 50 1120 130 1260 60" stroke="currentColor" strokeWidth="1" />
          <path d="M-40 205C240 115 500 235 780 145C1000 75 1140 155 1280 85" stroke="currentColor" strokeWidth="1" />
        </svg>
        <div className="container consult-inner">
          <div className="consultation-strip">
            <div className="consultation-strip__head">
              <span className="eyebrow eyebrow--dark">Reserve Apartment</span>
              <h2 className="section-title section-title--dark">
                Find Your Next <br />
                Private Residence
              </h2>
              {selectedResidence && (
                <div
                  key={`reserve-${selectedResidence.id}`}
                  className="reserve-preview slide-fade-in"
                >
                  <div className="reserve-preview__media">
                    <img
                      src={selectedResidence.image}
                      alt={selectedResidence.title}
                      className="reserve-preview__img"
                    />
                  </div>
                  <div className="reserve-preview__meta">
                    <div>
                      <p className="reserve-preview__title">
                        {selectedResidence.title}
                      </p>
                      <p className="reserve-preview__loc">
                        {selectedResidence.location}
                      </p>
                    </div>
                    <span className="reserve-preview__price">
                      {selectedResidence.priceLabel}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="consultation-strip__right">
              <p className="consultation-strip__sub">
                Share your requirements and a Senior Property Advisor will reach
                out within 2 hours.
              </p>

              <form onSubmit={handleSubmit} className="consultation-form">
                <div className="input-wrap">
                  <User size={14} className="input-wrap__icon" />
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-input form-input--ivory"
                  />
                </div>
                <div className="input-wrap">
                  <Phone size={14} className="input-wrap__icon" />
                  <input
                    type="tel"
                    required
                    placeholder="Phone (+91)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="form-input form-input--ivory"
                  />
                </div>
                <div className="input-wrap">
                  <Mail size={14} className="input-wrap__icon" />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-input form-input--ivory"
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn--charcoal btn--pill consultation-form__btn"
                >
                  Request Private Callback
                  <ArrowUpRight size={14} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer dark-curves-sec" ref={footerRef}>
        <GoldCurvesBg variant="footer" />
        <div className="container dark-sec-inner">
          <div className="footer__grid">
            <div className="footer__brand">
              <div className="footer__logo">
                <span className="brand__monogram" aria-hidden="true">
                  A
                </span>
                <span className="footer__logo-text">APEX TOWER</span>
              </div>
              <p className="footer__desc">
                India’s premier luxury real estate advisory specializing in
                architectural residences, penthouses, and private estates.
              </p>
            </div>

            <div>
              <h4 className="footer__heading">Explore</h4>
              <ul className="footer__links">
                <li>
                  <a href="#properties">Featured Residences</a>
                </li>
                <li>
                  <a href="#neighborhoods">Prime Neighborhoods</a>
                </li>
                <li>
                  <a href="#properties">Projects</a>
                </li>
                <li>
                  <a href="#calculator">EMI Calculator</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer__heading">Company</h4>
              <ul className="footer__links">
                <li>
                  <a href="#stories">About Apex Tower</a>
                </li>
                <li>
                  <a href="#consultation">Our Advisors</a>
                </li>
                <li>
                  <a href="#calculator">Insights</a>
                </li>
                <li>
                  <a href="#consultation">Careers</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer__heading">Contact</h4>
              <ul className="footer__contact">
                <li>
                  <Phone size={14} className="icon-gold" /> +91 40 4890 1234
                </li>
                <li>
                  <Mail size={14} className="icon-gold" /> concierge@apextower.in
                </li>
                <li>
                  <MapPin size={14} className="icon-gold shrink-0" /> Road No. 36,
                  Jubilee Hills, Hyderabad
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer__heading">Follow</h4>
              <div className="footer__socials">
                <a href="#hero" aria-label="Instagram" className="footer__social-btn">
                  <Instagram size={15} />
                </a>
                <a href="#hero" aria-label="LinkedIn" className="footer__social-btn">
                  <Linkedin size={15} />
                </a>
                <a href="#hero" aria-label="Website" className="footer__social-btn">
                  <Globe size={15} />
                </a>
              </div>
            </div>
          </div>

          <div className="footer__bottom">
            <p>&copy; 2026 Apex Tower. All rights reserved.</p>
            <div className="footer__legal">
              <a href="#hero">Privacy</a>
              <a href="#hero">Terms</a>
              <a href="#hero">RERA Disclosure</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
