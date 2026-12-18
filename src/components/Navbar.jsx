import { useState, useEffect } from 'react';
import { Compass, Calendar, Menu, X } from 'lucide-react';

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
          <div className="brand__icon">
            <Compass size={16} />
          </div>
          <div className="brand__text">
            <span className="brand__name">AURELIA</span>
            <span className="brand__sub">Estates</span>
          </div>
        </a>

        <nav className="nav-links">
          <a href="#properties">Buy</a>
          <a href="#properties" onClick={onResetFilter}>
            Rent
          </a>
          <a href="#properties">Projects</a>
          <a href="#neighborhoods">Neighborhoods</a>
          <a href="#why-aurelia">About</a>
        </nav>

        <div className="nav-actions">
          <a href="#consultation" className="btn btn--gold btn--pill nav-cta">
            <Calendar size={14} />
            Schedule Viewing
          </a>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-menu">
          <nav className="container mobile-menu__nav">
            <a href="#properties" onClick={closeMobile}>
              Buy
            </a>
            <a
              href="#properties"
              onClick={() => {
                onResetFilter();
                closeMobile();
              }}
            >
              Rent
            </a>
            <a href="#properties" onClick={closeMobile}>
              Projects
            </a>
            <a href="#neighborhoods" onClick={closeMobile}>
              Neighborhoods
            </a>
            <a href="#why-aurelia" onClick={closeMobile}>
              About
            </a>
            <a
              href="#consultation"
              onClick={closeMobile}
              className="btn btn--gold btn--pill mobile-menu__cta"
            >
              Schedule Viewing
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
