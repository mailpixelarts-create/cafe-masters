import { useEffect, useRef } from 'react';
import { staggerRevealOnScroll, revealOnScroll } from '../../animations/sections';
import { JOURNAL_ENTRIES } from '../../utils/constants';
import './Journal.scss';

export default function Journal() {
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headerRef.current) revealOnScroll(headerRef.current, { y: 50 });
    if (cardsRef.current) {
      const cards = Array.from(cardsRef.current.querySelectorAll('.journal__card'));
      staggerRevealOnScroll(cards as HTMLElement[], { y: 60, stagger: 0.15 });
    }
  }, []);

  return (
    <section className="journal" id="journal">
      <div className="container">
        <div className="journal__header" ref={headerRef}>
          <div className="journal__header-left">
            <span className="journal__label label">The Journal</span>
            <h2 className="journal__title">
              Dispatches from the <em>intersection</em> of coffee, culture, and craft.
            </h2>
          </div>
          <a href="#" className="journal__view-all">
            <span>View All</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>

        <div className="journal__grid" ref={cardsRef}>
          {JOURNAL_ENTRIES.map((entry) => (
            <article key={entry.title} className="journal__card">
              <div className="journal__card-image">
                <div className="journal__card-visual image-hover">
                  <div className="journal__card-placeholder">
                    <span className="journal__card-placeholder-icon">◆</span>
                  </div>
                </div>
                <span className="journal__card-category caption">{entry.category}</span>
              </div>

              <div className="journal__card-content">
                <div className="journal__card-meta">
                  <span className="journal__card-date">{entry.date}</span>
                  <span className="journal__card-divider">·</span>
                  <span className="journal__card-read">{entry.readTime}</span>
                </div>
                <h3 className="journal__card-title">{entry.title}</h3>
                <p className="journal__card-excerpt">{entry.excerpt}</p>
                <a href="#" className="journal__card-link">
                  <span>Read More</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M7 17L17 7M17 7H7M17 7V17" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
