import { useEffect } from 'react';
import { useScrollTrigger } from '../../hooks/useScrollTrigger';
import { initGalleryAnimations, initImageStacking, initSpotlightEffect } from '../../animations/gallery';
import './LoungeGallery.scss';

const GALLERY_ITEMS = [
  { id: 1, alt: 'The main bar, brass and marble', caption: 'The Bar' },
  { id: 2, alt: 'Dimly lit private room', caption: 'The Vault' },
  { id: 3, alt: 'Jazz quartet performing', caption: 'Live Sessions' },
  { id: 4, alt: 'Coffee being prepared', caption: 'The Ritual' },
  { id: 5, alt: 'Velvet seating area', caption: 'The Parlor' },
  { id: 6, alt: 'Outdoor terrace at night', caption: 'The Terrace' },
];

export default function LoungeGallery() {
  const sectionRef = useScrollTrigger<HTMLElement>();

  useEffect(() => {
    const timer = setTimeout(() => {
      initGalleryAnimations();
      initImageStacking();
      initSpotlightEffect();
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="gallery" id="gallery" ref={sectionRef}>
      <div className="gallery__container">
        <div className="gallery__header reveal">
          <span className="gallery__label">The Space</span>
          <h2 className="gallery__title">
            Glimpses Into<br />The Darkness
          </h2>
          <div className="gallery__divider" />
        </div>

        <div className="gallery__editorial">
          <div className="gallery__editorial-row gallery__editorial-row--large">
            <div className="gallery__image-wrapper reveal-scale">
              <div className="gallery__image" style={{ backgroundColor: '#1a1a1a' }}>
                <div className="gallery__image-overlay" />
              </div>
              <span className="gallery__image-caption">The Bar — Where brass meets marble</span>
            </div>
          </div>

          <div className="gallery__editorial-row gallery__editorial-row--two">
            <div className="gallery__image-wrapper reveal-scale">
              <div className="gallery__image" style={{ backgroundColor: '#181818' }}>
                <div className="gallery__image-overlay" />
              </div>
              <span className="gallery__image-caption">The Vault — Intimate and impenetrable</span>
            </div>
            <div className="gallery__image-wrapper reveal-scale">
              <div className="gallery__image" style={{ backgroundColor: '#1c1c1c' }}>
                <div className="gallery__image-overlay" />
              </div>
              <span className="gallery__image-caption">Live Sessions — Jazz fills the air</span>
            </div>
          </div>

          <div className="gallery__editorial-row gallery__editorial-row--offset">
            <div className="gallery__image-wrapper reveal-scale">
              <div className="gallery__image" style={{ backgroundColor: '#161616' }}>
                <div className="gallery__image-overlay" />
              </div>
              <span className="gallery__image-caption">The Ritual — Every pour is precision</span>
            </div>
          </div>

          <div className="gallery__editorial-row gallery__editorial-row--two">
            <div className="gallery__image-wrapper reveal-scale">
              <div className="gallery__image" style={{ backgroundColor: '#191919' }}>
                <div className="gallery__image-overlay" />
              </div>
              <span className="gallery__image-caption">The Parlor — Velvet walls and whispers</span>
            </div>
            <div className="gallery__image-wrapper reveal-scale">
              <div className="gallery__image" style={{ backgroundColor: '#1b1b1b' }}>
                <div className="gallery__image-overlay" />
              </div>
              <span className="gallery__image-caption">The Terrace — Night air and neon</span>
            </div>
          </div>
        </div>

        <div className="gallery__stack">
          {GALLERY_ITEMS.map((item, i) => (
            <div
              key={item.id}
              className="gallery__stack-item"
              style={{ zIndex: GALLERY_ITEMS.length - i }}
            >
              <div className="gallery__stack-image" style={{ backgroundColor: `hsl(0, 0%, ${8 + i}%)` }}>
                <div className="gallery__stack-overlay" />
              </div>
              <span className="gallery__stack-caption">{item.caption}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
