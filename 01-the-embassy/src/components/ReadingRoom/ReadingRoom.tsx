import { useEffect, useRef } from 'react';
import { horizontalScroll, revealOnScroll } from '../../animations/sections';
import './ReadingRoom.scss';

const BOOKS = [
  { title: 'The Architecture of Silence', author: 'Kenji Yamamoto', category: 'Architecture' },
  { title: 'A History of Coffee & Diplomacy', author: 'Eleanor Vance', category: 'History' },
  { title: 'Ceramic Philosophies', author: 'Yuki Tanaka', category: 'Craft' },
  { title: 'The Salons of Vienna', author: 'Marcus Chen', category: 'Culture' },
  { title: 'Quiet Luxury: A Manifesto', author: 'Isabella Moretti', category: 'Design' },
  { title: 'Letters from Constantinople', author: 'Omar Farid', category: 'Travel' },
  { title: 'The Art of Slow Living', author: 'Sofia Laurent', category: 'Lifestyle' },
  { title: 'Brass & Stone', author: 'David Park', category: 'Architecture' },
];

export default function ReadingRoom() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headerRef.current) revealOnScroll(headerRef.current, { y: 50 });
    if (scrollRef.current && sectionRef.current) {
      const scrollContainer = scrollRef.current;
      const scrollWidth = scrollContainer.scrollWidth - scrollContainer.parentElement!.offsetWidth;
      horizontalScroll(scrollContainer, -scrollWidth);
    }
  }, []);

  return (
    <section className="reading-room" id="reading-room" ref={sectionRef}>
      <div className="container">
        <div className="reading-room__header" ref={headerRef}>
          <span className="reading-room__label label">The Reading Room</span>
          <h2 className="reading-room__title">
            3,000 volumes. <br />
            <em>One quiet afternoon.</em>
          </h2>
          <p className="reading-room__description">
            Our library houses a curated collection of works on architecture,
            culture, diplomacy, and the art of living well. Wingback chairs,
            green leather, and the soft rustle of turning pages.
          </p>
        </div>
      </div>

      <div className="reading-room__scroll-wrapper">
        <div className="reading-room__scroll" ref={scrollRef}>
          {BOOKS.map((book, i) => (
            <article key={book.title} className="reading-room__book">
              <div className="reading-room__book-spine">
                <span className="reading-room__book-number">0{i + 1}</span>
              </div>
              <div className="reading-room__book-cover">
                <div className="reading-room__book-pattern">
                  <svg viewBox="0 0 100 140" className="reading-room__book-svg">
                    <rect x="5" y="5" width="90" height="130" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="20" y1="40" x2="80" y2="40" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="30" y1="55" x2="70" y2="55" stroke="currentColor" strokeWidth="0.5" />
                    <rect x="35" y="70" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="0.5" />
                  </svg>
                </div>
                <div className="reading-room__book-info">
                  <span className="reading-room__book-category caption">{book.category}</span>
                  <h3 className="reading-room__book-title">{book.title}</h3>
                  <span className="reading-room__book-author">{book.author}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="reading-room__footer">
          <p className="reading-room__footer-text">
            The Reading Room is open to all guests. Coffee service available.
            <em> Silence is appreciated.</em>
          </p>
        </div>
      </div>
    </section>
  );
}
