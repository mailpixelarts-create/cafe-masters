import { useEffect, useRef } from 'react';
import { revealOnScroll, staggerRevealOnScroll } from '../../animations/sections';
import { COFFEE_PROGRAM } from '../../utils/constants';
import './CoffeeProgram.scss';

export default function CoffeeProgram() {
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headerRef.current) revealOnScroll(headerRef.current, { y: 50 });
    if (cardsRef.current) {
      const cards = Array.from(cardsRef.current.querySelectorAll('.coffee__card'));
      staggerRevealOnScroll(cards as HTMLElement[], { y: 60, stagger: 0.15 });
    }
  }, []);

  return (
    <section className="coffee" id="coffee">
      <div className="container">
        <div className="coffee__header" ref={headerRef}>
          <div className="coffee__header-left">
            <span className="coffee__label label">The Coffee Program</span>
            <h2 className="coffee__title">
              Three coffees. Three personalities. One philosophy.
            </h2>
          </div>
          <div className="coffee__header-right">
            <p className="coffee__description">
              Each coffee in our program is selected not only for its exceptional
              quality but for the story it tells. Sourced from single-origin farms,
              roasted locally in small batches, and prepared with the precision of
              a diplomatic protocol.
            </p>
          </div>
        </div>

        <div className="coffee__grid" ref={cardsRef}>
          {COFFEE_PROGRAM.map((coffee, i) => (
            <article key={coffee.name} className="coffee__card">
              <div className="coffee__card-header">
                <span className="coffee__card-index">0{i + 1}</span>
                <span className="coffee__card-origin">{coffee.origin}</span>
              </div>

              <div className="coffee__card-visual">
                <div className="coffee__card-circle">
                  <svg viewBox="0 0 120 120" className="coffee__card-svg">
                    <circle
                      cx="60"
                      cy="60"
                      r="58"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.5"
                      strokeDasharray="4 4"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="40"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.5"
                    />
                  </svg>
                  <span className="coffee__card-price">${coffee.price}</span>
                </div>
              </div>

              <h3 className="coffee__card-name">{coffee.name}</h3>
              <p className="coffee__card-notes">{coffee.notes}</p>
              <p className="coffee__card-description">{coffee.description}</p>

              <div className="coffee__card-footer">
                <span className="coffee__card-tag caption">Single Origin</span>
                <span className="coffee__card-tag caption">Hand Poured</span>
              </div>
            </article>
          ))}
        </div>

        <div className="coffee__cta">
          <a href="#reservation" className="coffee__btn">
            <span>View Full Menu</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
