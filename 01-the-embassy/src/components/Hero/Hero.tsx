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
      <div className="hero__bg">
        <img src="/images/14-hero-facade-twilight.jpg" alt="" />
      </div>

      <div className="hero__architecture">
        <svg className="hero__blueprint" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Grid lines */}
          <line x1="0" y1="200" x2="1200" y2="200" className="hero__grid-line" />
          <line x1="0" y1="400" x2="1200" y2="400" className="hero__grid-line" />
          <line x1="0" y1="600" x2="1200" y2="600" className="hero__grid-line" />
          <line x1="300" y1="0" x2="300" y2="800" className="hero__grid-line" />
          <line x1="600" y1="0" x2="600" y2="800" className="hero__grid-line" />
          <line x1="900" y1="0" x2="900" y2="800" className="hero__grid-line" />
          
          {/* Embassy facade */}
          <rect x="250" y="250" width="700" height="400" className="hero__facade" />
          <rect x="350" y="350" width="500" height="300" className="hero__inner" />
          
          {/* Columns */}
          <line x1="400" y1="250" x2="400" y2="650" className="hero__column" />
          <line x1="500" y1="250" x2="500" y2="650" className="hero__column" />
          <line x1="700" y1="250" x2="700" y2="650" className="hero__column" />
          <line x1="800" y1="250" x2="800" y2="650" className="hero__column" />
          
          {/* Pediment */}
          <path d="M250 250 L600 150 L950 250" className="hero__pediment" />
          
          {/* Door */}
          <rect x="550" y="450" width="100" height="200" className="hero__door" />
          <circle cx="600" cy="550" r="3" className="hero__door-handle" />
        </svg>
      </div>

      <div className="hero__vignette" />

      <div className="hero__content">
        <div className="hero__passport">
          <div className="hero__passport-stamp">
            <span>APPROVED</span>
            <span className="hero__passport-date">2025</span>
          </div>
        </div>

        <div className="hero__tag">
          <div className="hero__tag-dash" />
          <span>International Cultural Café & Diplomatic House</span>
          <div className="hero__tag-dash" />
        </div>

        <h1 className="hero__title">
          <span className="hero__title-line">A House For</span>
          <span className="hero__title-line hero__title-line--accent">Coffee, Culture</span>
          <span className="hero__title-line">And Conversation</span>
        </h1>

        <p className="hero__subtitle">
          Where the world meets over exceptional coffee and meaningful dialogue.
        </p>

        <div className="hero__divider">
          <div className="hero__divider-line" />
          <div className="hero__divider-emblem">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L15 8L22 9L17 14L18 21L12 18L6 21L7 14L2 9L9 8L12 2Z" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
          <div className="hero__divider-line" />
        </div>

        <div className="hero__actions">
          <a href="#reservation" className="hero__btn hero__btn--primary">
            <span>Reserve Your Table</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
          <a href="#manifesto" className="hero__btn hero__btn--secondary">
            <span>Read Our Manifesto</span>
          </a>
        </div>

        <div className="hero__meta">
          <div className="hero__meta-item">
            <span className="hero__meta-label">Location</span>
            <span className="hero__meta-value">12 Embassy Row, London</span>
          </div>
          <div className="hero__meta-divider" />
          <div className="hero__meta-item">
            <span className="hero__meta-label">Hours</span>
            <span className="hero__meta-value">7:00 AM — 11:00 PM</span>
          </div>
          <div className="hero__meta-divider" />
          <div className="hero__meta-item">
            <span className="hero__meta-label">Established</span>
            <span className="hero__meta-value">2025</span>
          </div>
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <div className="hero__scroll-text">Scroll</div>
        <div className="hero__scroll-track">
          <div className="hero__scroll-thumb" />
        </div>
      </div>

      <div className="hero__coordinates">
        <span>51.5074° N</span>
        <span>0.1278° W</span>
      </div>

      <div className="hero__corner hero__corner--tl" />
      <div className="hero__corner hero__corner--tr" />
      <div className="hero__corner hero__corner--bl" />
      <div className="hero__corner hero__corner--br" />
    </section>
  );
}
