import { useEffect, useRef } from 'react';
import { horizontalScroll, revealOnScroll } from '../../animations/sections';
import './ReadingRoom.scss';

const BOOKS = [
  { title: 'The Architecture of Silence', author: 'Kenji Yamamoto', category: 'Architecture', image: '/images/34-staircase-top-down.jpg' },
  { title: 'A History of Coffee & Diplomacy', author: 'Eleanor Vance', category: 'History', image: '/images/32-coffee-beans-grinding.jpg' },
  { title: 'Ceramic Philosophies', author: 'Yuki Tanaka', category: 'Craft', image: '/images/24-tea-service.jpg' },
  { title: 'The Salons of Vienna', author: 'Marcus Chen', category: 'Culture', image: '/images/17-wine-bar.jpg' },
  { title: 'Quiet Luxury: A Manifesto', author: 'Isabella Moretti', category: 'Design', image: '/images/35-bronze-nameplate.jpg' },
  { title: 'Letters from Constantinople', author: 'Omar Farid', category: 'Travel', image: '/images/40-rainy-window.jpg' },
  { title: 'The Art of Slow Living', author: 'Sofia Laurent', category: 'Lifestyle', image: '/images/31-morning-breakfast-nook.jpg' },
  { title: 'Brass & Stone', author: 'David Park', category: 'Architecture', image: '/images/16-brass-staircase.jpg' },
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
          <div className="reading-room__header-content">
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
          <div className="reading-room__header-image image-hover">
            <img
              src="/images/21-library-bookshelf-detail.jpg"
              alt="Library bookshelf detail"
              loading="lazy"
            />
          </div>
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
                <div className="reading-room__book-image">
                  <img src={book.image} alt={book.title} loading="lazy" />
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
