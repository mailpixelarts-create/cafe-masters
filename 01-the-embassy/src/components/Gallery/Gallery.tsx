import { useEffect, useRef } from 'react';
import { masonryLayout } from '../../animations/gallery';
import { revealOnScroll } from '../../animations/sections';
import './Gallery.scss';

const GALLERY_ITEMS = [
  {
    src: '/images/01-grand-hall.jpg',
    alt: 'The Grand Hall marble bar',
    span: 'large',
  },
  {
    src: '/images/05-coffee-preparation.jpg',
    alt: 'Coffee preparation ritual',
    span: 'small',
  },
  {
    src: '/images/02-library.jpg',
    alt: 'The Library reading room',
    span: 'small',
  },
  {
    src: '/images/03-garden.jpg',
    alt: 'The Garden courtyard',
    span: 'large',
  },
  {
    src: '/images/06-brass-detail.jpg',
    alt: 'Brass detail close-up',
    span: 'small',
  },
  {
    src: '/images/07-pour-over-coffee.jpg',
    alt: 'Pour-over coffee preparation',
    span: 'small',
  },
  {
    src: '/images/04-salon.jpg',
    alt: 'The Salon interior',
    span: 'large',
  },
];

export default function Gallery() {
  const gridRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headerRef.current) revealOnScroll(headerRef.current, { y: 50 });
    if (gridRef.current) masonryLayout(gridRef.current);
  }, []);

  return (
    <section className="gallery" id="gallery">
      <div className="container">
        <div className="gallery__header" ref={headerRef}>
          <span className="gallery__label label">Gallery</span>
          <h2 className="gallery__title">
            Moments captured in <em>brass & marble.</em>
          </h2>
        </div>
      </div>

      <div className="gallery__grid" ref={gridRef}>
        {GALLERY_ITEMS.map((item, i) => (
          <article
            key={i}
            className={`gallery__item gallery__item--${item.span}`}
          >
            <div className="gallery__item-inner image-hover">
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
              />
              <div className="gallery__item-overlay">
                <span className="gallery__item-caption caption">{item.alt}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
