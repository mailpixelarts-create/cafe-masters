import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { NAV_LINKS } from '../../utils/constants';
import './Navigation.scss';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.Timeline | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuRef.current) return;

    if (tlRef.current) {
      tlRef.current.kill();
    }

    const links = menuRef.current.querySelectorAll('.nav__mobile-link');
    const footer = menuRef.current.querySelector('.nav__mobile-footer');

    if (menuOpen) {
      document.body.style.overflow = 'hidden';

      const tl = gsap.timeline();
      tlRef.current = tl;

      tl.set(menuRef.current, { visibility: 'visible' });
      tl.fromTo(menuRef.current, 
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'power4.inOut' }
      );
      tl.fromTo(links, 
        { opacity: 0, y: 40, rotateX: -15 },
        { opacity: 1, y: 0, rotateX: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out' },
        '-=0.3'
      );
      tl.fromTo(footer,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
        '-=0.2'
      );
    } else {
      document.body.style.overflow = '';

      const tl = gsap.timeline();
      tlRef.current = tl;

      tl.to(links, {
        opacity: 0, y: -20, duration: 0.3, stagger: 0.03, ease: 'power2.in'
      });
      tl.to(footer, {
        opacity: 0, duration: 0.2, ease: 'power2.in'
      }, '-=0.2');
      tl.to(menuRef.current, {
        clipPath: 'inset(0 0 100% 0)', duration: 0.6, ease: 'power4.inOut'
      }, '-=0.1');
      tl.set(menuRef.current, { visibility: 'hidden' });
    }

    return () => {
      if (tlRef.current) tlRef.current.kill();
    };
  }, [menuOpen]);

  const toggleMenu = () => {
    setMenuOpen(prev => !prev);
  };

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav__container">
        <a href="#" className="nav__logo">
          <span className="nav__logo-the">THE</span>
          <span className="nav__logo-noir">NOIR</span>
        </a>

        <div className="nav__links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav__link">
              <span className="nav__link-text">{link.label}</span>
              <span className="nav__link-hover">{link.label}</span>
            </a>
          ))}
        </div>

        <button
          className={`nav__hamburger ${menuOpen ? 'nav__hamburger--open' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span className="nav__hamburger-line nav__hamburger-line--1" />
          <span className="nav__hamburger-line nav__hamburger-line--2" />
        </button>
      </div>

      <div className="nav__mobile" ref={menuRef}>
        <div className="nav__mobile-bg" />
        <div className="nav__mobile-content">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className="nav__mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav__mobile-link-number">0{i + 1}</span>
              <span className="nav__mobile-link-label">{link.label}</span>
              <span className="nav__mobile-link-line" />
            </a>
          ))}
        </div>
        <div className="nav__mobile-footer">
          <span>Members Only</span>
          <div className="nav__mobile-divider" />
          <span>Est. 2024</span>
        </div>
      </div>
    </nav>
  );
}
