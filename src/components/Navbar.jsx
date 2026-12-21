import { useState, useEffect, useCallback } from 'react';
import { X, ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Buy', target: 'properties', reset: true },
  { label: 'Rent', target: 'properties', reset: true },
  { label: 'Projects', target: 'properties', reset: false },
  { label: 'Neighborhoods', target: 'neighborhoods', reset: false },
  { label: 'Insights', target: 'calculator', reset: false },
  { label: 'About', target: 'stories', reset: false },
];

export default function Navbar({ onResetFilter }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeTarget, setActiveTarget] = useState('');

  useEffect(() => {
    const sectionIds = ['properties', 'neighborhoods', 'calculator', 'stories'];
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const y = window.scrollY + 140;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= y) current = id;
      }
      setActiveTarget(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navigateTo = useCallback(
    (e, targetId, shouldReset = false) => {
      e.preventDefault();
      if (shouldReset && onResetFilter) onResetFilter();
      setMobileOpen(false);

      if (targetId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [onResetFilter]
  );

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#hero"
          className="brand"
          onClick={(e) => navigateTo(e, 'hero')}
        >
          <span className="brand__monogram" aria-hidden="true">
            A
          </span>
          <div className="brand__text">
            <span className="brand__name">APEX TOWER</span>
            <span className="brand__sub">ESTATES</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={`#${item.target}`}
              className={activeTarget === item.target ? 'nav-link--active' : ''}
              onClick={(e) => navigateTo(e, item.target, item.reset)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href="#consultation"
            className="nav-cta"
            onClick={(e) => navigateTo(e, 'consultation')}
          >
            <span>Schedule Viewing</span>
            <ArrowUpRight size={14} strokeWidth={1.75} />
          </a>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X size={20} strokeWidth={1.6} />
            ) : (
              <span className="burger-lines" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            )}
          </button>
        </div>
      </div>

      <div
        className={`mobile-menu ${mobileOpen ? 'mobile-menu--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <nav className="container mobile-menu__nav" aria-label="Mobile navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={`#${item.target}`}
              tabIndex={mobileOpen ? 0 : -1}
              onClick={(e) => navigateTo(e, item.target, item.reset)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#consultation"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={(e) => navigateTo(e, 'consultation')}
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
