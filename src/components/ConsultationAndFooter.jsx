import { useState, useRef } from 'react';
import { Phone, Mail, MapPin, ArrowUpRight, User } from 'lucide-react';
import { useSectionReveal } from '../hooks/useSectionReveal';

export default function ConsultationAndFooter({ onShowToast }) {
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
      'Thank you. A Senior Property Advisor will reach out within 2 hours.'
    );
  };

  return (
    <>
      <section
        id="consultation"
        ref={consultRef}
        className="section section--ivory consultation-sec"
      >
        <div className="container">
          <div className="consultation-strip">
            <div className="consultation-strip__head">
              <span className="eyebrow eyebrow--dark">Private Consultation</span>
              <h2 className="section-title section-title--dark">
                Find Your Next Private Residence
              </h2>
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

      <footer className="footer" ref={footerRef}>
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <div className="footer__logo">
                <span className="brand__monogram" aria-hidden="true">
                  A
                </span>
                <span className="footer__logo-text">APEX TOWER</span>
              </div>
              <p className="footer__desc">
                Architectural sky residences, private estates, and bespoke homes
                across India’s premier addresses.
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
                  <a href="#why-aurelia">Architecture</a>
                </li>
                <li>
                  <a href="#calculator">EMI Calculator</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="footer__heading">Contact</h4>
              <ul className="footer__contact">
                <li>
                  <Phone size={15} className="icon-gold" /> +91 40 4890 1234
                </li>
                <li>
                  <Mail size={15} className="icon-gold" /> concierge@apextower.in
                </li>
                <li>
                  <MapPin size={15} className="icon-gold shrink-0" /> Road No. 36,
                  Jubilee Hills, Hyderabad
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
            <p>&copy; 2026 Apex Tower. All rights reserved.</p>
            <p>Private Architectural Real Estate Advisory • India</p>
          </div>
        </div>
      </footer>
    </>
  );
}
