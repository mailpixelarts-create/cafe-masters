import { useState, useEffect } from 'react';
import { NAV_LINKS } from '../../utils/constants';
import './Navigation.scss';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  return (
    <header className={`nav ${isScrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__container">
        <a href="#" className="nav__logo">
          <span className="nav__logo-mark">◆</span>
          <span className="nav__logo-text">THE EMBASSY</span>
        </a>

        <nav className="nav__links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav__link">
              <span className="nav__link-text">{link.label}</span>
              <span className="nav__link-line" />
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <a href="#reservation" className="nav__cta">
            Reserve
          </a>
        </div>

        <button
          className={`nav__burger ${isMobileOpen ? 'nav__burger--open' : ''}`}
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label="Toggle menu"
        >
          <span className="nav__burger-line" />
          <span className="nav__burger-line" />
          <span className="nav__burger-line" />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`nav__mobile ${isMobileOpen ? 'nav__mobile--open' : ''}`}>
        <nav className="nav__mobile-links">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className="nav__mobile-link"
              style={{ transitionDelay: `${i * 0.05 + 0.2}s` }}
              onClick={() => setIsMobileOpen(false)}
            >
              <span className="nav__mobile-link-index">0{i + 1}</span>
              <span className="nav__mobile-link-text">{link.label}</span>
            </a>
          ))}
        </nav>
        <div className="nav__mobile-footer">
          <p className="nav__mobile-tagline">International Cultural Café</p>
          <a href="#reservation" className="nav__mobile-cta" onClick={() => setIsMobileOpen(false)}>
            Make a Reservation
          </a>
        </div>
      </div>
    </header>
  );
}
