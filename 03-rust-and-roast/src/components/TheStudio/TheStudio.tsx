import LazyImage from '../LazyImage/LazyImage';
import { useRef } from 'react';
import { gsap } from 'gsap';
import { useScrollTrigger } from '../../hooks/useScrollTrigger';
import './TheStudio.scss';

const STUDIO_IMAGES = [
  { id: 1, label: 'Main Hall', size: 'large', image: '/images/image-16-main-hall-the-studio.png' },
  { id: 2, label: 'Tasting Room', size: 'medium', image: '/images/image-17-tasting-room.png' },
  { id: 3, label: 'The Bar', size: 'medium', image: '/images/image-18-the-bar.png' },
  { id: 4, label: 'Gallery Wall', size: 'small', image: '/images/image-19-gallery-wall.png' },
  { id: 5, label: 'Kitchen Studio', size: 'small', image: '/images/image-20-kitchen-studio.png' },
  { id: 6, label: 'Terrace', size: 'small', image: '/images/image-21-terrace.png' },
];

export default function TheStudio() {
  const sectionRef = useRef<HTMLElement>(null);

  useScrollTrigger({
    trigger: '.studio__header',
    start: 'top 80%',
    onEnter: () => {
      gsap.fromTo(
        '.studio__title .line',
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', stagger: 0.1 }
      );
      gsap.fromTo(
        '.studio__desc',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out', delay: 0.3 }
      );
    },
  });

  useScrollTrigger({
    trigger: '.studio__grid',
    start: 'top 85%',
    onEnter: () => {
      gsap.fromTo(
        '.studio__image',
        { y: 60, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 1, ease: 'expo.out', stagger: 0.08 }
      );
    },
  });

  return (
    <section className="studio section" id="studio" ref={sectionRef}>
      <div className="studio__header container">
        <div className="studio__label text-label">
          <span className="studio__label-line" />
          <span>The Space</span>
        </div>
        <h2 className="studio__title text-editorial">
          <span className="line">Where</span>
          <span className="line">Design</span>
          <span className="line">Lives</span>
        </h2>
        <p className="studio__desc text-body">
          A former industrial space transformed into a sanctuary of taste and texture.
          Every surface tells a story of craft and intention.
        </p>
      </div>

      <div className="studio__grid container">
        {STUDIO_IMAGES.map((img) => (
          <div
            key={img.id}
            className={`studio__image studio__image--${img.size}`}
          >
            <div className="studio__image-inner">
              <LazyImage src={img.image} alt={img.label} />
            </div>
            <span className="studio__image-label text-mono">{img.label}</span>
          </div>
        ))}
      </div>

      <div className="studio__stats container">
        <div className="studio__stat">
          <span className="studio__stat-number text-editorial">340m²</span>
          <span className="studio__stat-label text-mono">Total Space</span>
        </div>
        <div className="studio__stat">
          <span className="studio__stat-number text-editorial">6m</span>
          <span className="studio__stat-label text-mono">Ceiling Height</span>
        </div>
        <div className="studio__stat">
          <span className="studio__stat-number text-editorial">12</span>
          <span className="studio__stat-label text-mono">Tasting Counter Seats</span>
        </div>
      </div>
    </section>
  );
}
