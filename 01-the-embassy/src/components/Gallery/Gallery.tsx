import { useEffect, useRef } from 'react';
import { masonryLayout } from '../../animations/gallery';
import { revealOnScroll } from '../../animations/sections';
import './Gallery.scss';

const GALLERY_ITEMS = [
  {
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    alt: 'The Grand Hall marble bar',
    span: 'large',
  },
  {
    src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80',
    alt: 'Coffee preparation ritual',
    span: 'small',
  },
  {
    src: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&q=80',
    alt: 'The Library reading room',
    span: 'small',
  },
  {
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80',
    alt: 'The Garden courtyard',
    span: 'large',
  },
  {
    src: 'https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=600&q=80',
    alt: 'Brass detail close-up',
    span: 'small',
  },
  {
    src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80',
    alt: 'Pour-over coffee preparation',
    span: 'small',
  },
  {
    src: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80',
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
