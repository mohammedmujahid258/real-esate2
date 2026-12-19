import { useState, useEffect } from 'react';
import { Calendar, Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar({ onResetFilter }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#hero" className="brand">
          <span className="brand__monogram" aria-hidden="true">
            A
          </span>
          <div className="brand__text">
            <span className="brand__name">APEX TOWER</span>
            <span className="brand__sub">Residences</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#properties" onClick={onResetFilter}>
            Residences
          </a>
          <a href="#neighborhoods">Neighborhoods</a>
          <a href="#why-aurelia">Architecture</a>
          <a href="#calculator">Estimator</a>
          <a href="#consultation">Contact</a>
        </nav>

        <div className="nav-actions">
          <a href="#consultation" className="btn btn--gold btn--pill nav-cta">
            <Calendar size={14} />
            Schedule Viewing
            <ArrowUpRight size={14} />
          </a>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        className={`mobile-menu ${mobileOpen ? 'mobile-menu--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <nav className="container mobile-menu__nav" aria-label="Mobile navigation">
          <a
            href="#properties"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => {
              onResetFilter();
              closeMobile();
            }}
          >
            Residences
          </a>
          <a
            href="#neighborhoods"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={closeMobile}
          >
            Neighborhoods
          </a>
          <a
            href="#why-aurelia"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={closeMobile}
          >
            Architecture
          </a>
          <a
            href="#calculator"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={closeMobile}
          >
            Estimator
          </a>
          <a
            href="#consultation"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={closeMobile}
          >
            Contact
          </a>
          <a
            href="#consultation"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={closeMobile}
            className="btn btn--gold btn--pill mobile-menu__cta"
          >
            Schedule Viewing
            <ArrowUpRight size={14} />
          </a>
        </nav>
      </div>
    </header>
  );
}
