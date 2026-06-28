import LazyImage from '../LazyImage/LazyImage';
import { useRef } from 'react';
import { gsap } from 'gsap';
import { useScrollTrigger } from '../../hooks/useScrollTrigger';
import './EditorialGallery.scss';

const GALLERY_ITEMS = [
  { id: 1, title: 'Silhouette I', category: 'Campaign', aspect: '3/4', image: '/images/image-01-silhouette-i.png' },
  { id: 2, title: 'Negative Space', category: 'Editorial', aspect: '4/5', image: '/images/image-02-negative-space.png' },
  { id: 3, title: 'Chrome Reflection', category: 'Still Life', aspect: '1/1', image: '/images/image-03-chrome-reflection.png' },
  { id: 4, title: 'The Pour', category: 'Campaign', aspect: '2/3', image: '/images/image-04-the-pour.png' },
  { id: 5, title: 'Concrete Dreams', category: 'Interior', aspect: '3/4', image: '/images/image-05-concrete-dreams.png' },
  { id: 6, title: 'Minimalist Form', category: 'Editorial', aspect: '4/5', image: '/images/image-06-minimalist-form.png' },
  { id: 7, title: 'Black on Black', category: 'Campaign', aspect: '1/1', image: '/images/image-07-black-on-black.png' },
  { id: 8, title: 'Steam & Light', category: 'Still Life', aspect: '2/3', image: '/images/image-08-steam-and-light.png' },
  { id: 9, title: 'The Architect', category: 'Portrait', aspect: '3/4', image: '/images/image-09-the-architect.png' },
  { id: 10, title: 'Gallery View', category: 'Interior', aspect: '4/5', image: '/images/image-10-gallery-view.png' },
  { id: 11, title: 'Ceramic Study', category: 'Still Life', aspect: '1/1', image: '/images/image-11-ceramic-study.png' },
  { id: 12, title: 'Editorial I', category: 'Campaign', aspect: '2/3', image: '/images/image-12-editorial-i.png' },
  { id: 13, title: 'White Volume', category: 'Interior', aspect: '3/4', image: '/images/image-13-white-volume.png' },
  { id: 14, title: 'The Ritual', category: 'Editorial', aspect: '4/5', image: '/images/image-14-the-ritual.png' },
  { id: 15, title: 'Noir Essence', category: 'Campaign', aspect: '2/3', image: '/images/image-15-noir-essence.png' },
];

export default function EditorialGallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollTrigger({
    trigger: '.gallery__header',
    start: 'top 80%',
    onEnter: () => {
      gsap.fromTo(
        '.gallery__title .line',
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', stagger: 0.1 }
      );
    },
  });

  useScrollTrigger({
    trigger: '.gallery__grid',
    start: 'top 85%',
    onEnter: () => {
      gsap.fromTo(
        '.gallery__item',
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'expo.out', stagger: 0.06 }
      );
    },
  });

  return (
    <section className="gallery section" id="gallery" ref={sectionRef}>
      <div className="gallery__header container">
        <div className="gallery__label text-label">
          <span className="gallery__label-line" />
          <span>Editorial Gallery</span>
        </div>
        <h2 className="gallery__title text-editorial">
          <span className="line">Fashion</span>
          <span className="line">Campaign</span>
        </h2>
      </div>

      <div className="gallery__grid">
        {GALLERY_ITEMS.map((item, i) => (
          <div
            className="gallery__item"
            key={item.id}
            style={{ '--aspect': item.aspect } as React.CSSProperties}
          >
            <div className="gallery__item-image">
              <LazyImage src={item.image} alt={item.title} />
            </div>
            <div className="gallery__item-info">
              <span className="gallery__item-index text-mono">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="gallery__item-meta">
                <span className="gallery__item-title text-body">{item.title}</span>
                <span className="gallery__item-category text-mono">{item.category}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
