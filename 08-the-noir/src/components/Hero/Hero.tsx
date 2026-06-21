import { useEffect, useRef } from 'react';
import { createHeroAnimation, createHeroParallax } from '../../animations/hero';
import './Hero.scss';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      createHeroAnimation();
      createHeroParallax();
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="hero" ref={heroRef}>
      <div className="hero__atmosphere">
        <div className="hero__smoke-layer">
          <div className="hero__smoke hero__smoke--1" />
          <div className="hero__smoke hero__smoke--2" />
          <div className="hero__smoke hero__smoke--3" />
          <div className="hero__smoke hero__smoke--4" />
          <div className="hero__smoke hero__smoke--5" />
          <div className="hero__smoke hero__smoke--6" />
        </div>

        <div className="hero__ember-field">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className={`hero__ember-particle hero__ember-particle--${i + 1}`} />
          ))}
        </div>

        <div className="hero__light-leak hero__light-leak--1" />
        <div className="hero__light-leak hero__light-leak--2" />
      </div>

      <div className="hero__vignette" />
      <div className="hero__noise" />
      <div className="hero__grain" />

      <div className="hero__frame">
        <div className="hero__frame-line hero__frame-line--top" />
        <div className="hero__frame-line hero__frame-line--right" />
        <div className="hero__frame-line hero__frame-line--bottom" />
        <div className="hero__frame-line hero__frame-line--left" />
      </div>

      <div className="hero__content">
        <div className="hero__overline">
          <div className="hero__overline-dash" />
          <span>Members Only</span>
          <div className="hero__overline-dash" />
        </div>

        <h1 className="hero__title">
          <span className="hero__title-line hero__title-line--1">
            <span className="hero__title-word">THE</span>
          </span>
          <span className="hero__title-line hero__title-line--2">
            <span className="hero__title-word hero__title-word--main">NOIR</span>
          </span>
        </h1>

        <div className="hero__divider">
          <div className="hero__divider-line" />
          <div className="hero__divider-diamond" />
          <div className="hero__divider-line" />
        </div>

        <p className="hero__subtitle">Underground Coffee Lounge</p>

        <p className="hero__tagline">
          Where darkness meets espresso,<br />
          and jazz fills the shadows.
        </p>

        <div className="hero__cta">
          <a href="#reservations" className="hero__cta-btn">
            <span className="hero__cta-text">Reserve a Table</span>
            <span className="hero__cta-arrow">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </a>
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <div className="hero__scroll-text">Scroll</div>
        <div className="hero__scroll-track">
          <div className="hero__scroll-thumb" />
        </div>
      </div>

      <div className="hero__coordinates">
        <span>40.7128° N</span>
        <span>74.0060° W</span>
      </div>
    </section>
  );
}
