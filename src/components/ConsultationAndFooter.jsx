import { useState, useRef } from 'react';
import { Compass, Phone, Mail, MapPin } from 'lucide-react';
import { useSectionReveal } from '../hooks/useSectionReveal';

export default function ConsultationAndFooter({ onShowToast }) {
  const consultRef = useRef(null);
  const footerRef = useRef(null);

  useSectionReveal(consultRef, {
    headingSelector: '.eyebrow, .section-title',
    paragraphSelector: '.consultation-box__sub',
    imageSelector: '',
    blockSelector: '.consultation-box',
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
      <section id="consultation" ref={consultRef} className="section section--cream consultation-sec">
        <div className="container container--narrow">
          <div className="consultation-box">
            <div className="consultation-box__head">
              <span className="eyebrow">Private Consultation</span>
              <h2 className="section-title">Find your next private residence</h2>
              <p className="consultation-box__sub">
                Leave your details and a Senior Property Advisor will reach out
                within 2 hours.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="consultation-form">
              <input
                type="text"
                required
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="form-input"
              />
              <input
                type="tel"
                required
                placeholder="Phone Number (+91)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="form-input"
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-input"
              />
              <button type="submit" className="btn btn--gold consultation-form__btn">
                Request Private Callback
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="footer" ref={footerRef}>
        <div className="container">
          <div className="footer__grid">
            <div className="footer__brand">
              <div className="footer__logo">
                <div className="brand__icon brand__icon--sm">
                  <Compass size={16} />
                </div>
                <span className="footer__logo-text">AURELIA ESTATES</span>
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
                  <a href="#why-aurelia">Why Aurelia</a>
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
                  <Mail size={15} className="icon-gold" /> concierge@aureliaestates.in
                </li>
                <li>
                  <MapPin size={15} className="icon-gold shrink-0" /> Road No. 36,
                  Jubilee Hills, Hyderabad
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
            <p>&copy; 2026 Aurelia Estates. All rights reserved.</p>
            <p>RERA Registered Real Estate Advisory • India</p>
          </div>
        </div>
      </footer>
    </>
  );
}
