import { useEffect } from 'react';
import { useScrollTrigger } from '../../hooks/useScrollTrigger';
import { initGalleryAnimations, initImageStacking, initSpotlightEffect } from '../../animations/gallery';
import './LoungeGallery.scss';

const GALLERY_ITEMS = [
  { id: 1, alt: 'The main bar, brass and marble', caption: 'The Bar', image: '/images/01-the-bar.jpg' },
  { id: 2, alt: 'Dimly lit private room', caption: 'The Vault', image: '/images/02-the-vault.jpg' },
  { id: 3, alt: 'Jazz quartet performing', caption: 'Live Sessions', image: '/images/03-live-sessions.jpg' },
  { id: 4, alt: 'Coffee being prepared', caption: 'The Ritual', image: '/images/04-the-ritual.jpg' },
  { id: 5, alt: 'Velvet seating area', caption: 'The Parlor', image: '/images/05-the-parlor.jpg' },
  { id: 6, alt: 'Outdoor terrace at night', caption: 'The Terrace', image: '/images/06-the-terrace.jpg' },
  { id: 7, alt: 'The vocalist performing', caption: 'The Vocalist', image: '/images/25-the-vocalist.jpg' },
  { id: 8, alt: 'The barista at work', caption: 'The Barista', image: '/images/26-the-barista.jpg' },
  { id: 9, alt: 'Friends sharing secrets', caption: 'The Confidantes', image: '/images/27-the-confidantes.jpg' },
  { id: 10, alt: 'Lost in thought', caption: 'The Dreamer', image: '/images/28-the-dreamer.jpg' },
  { id: 11, alt: 'Deep in a book', caption: 'The Reader', image: '/images/29-the-reader.jpg' },
  { id: 12, alt: 'Reflection in the mirror', caption: 'The Mirror', image: '/images/33-the-mirror.jpg' },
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
              <div className="gallery__image">
                <img src="/images/01-the-bar.jpg" alt="The main bar, brass and marble" loading="lazy" />
                <div className="gallery__image-overlay" />
              </div>
              <span className="gallery__image-caption">The Bar — Where brass meets marble</span>
            </div>
          </div>

          <div className="gallery__editorial-row gallery__editorial-row--two">
            <div className="gallery__image-wrapper reveal-scale">
              <div className="gallery__image">
                <img src="/images/25-the-vocalist.jpg" alt="The vocalist performing" loading="lazy" />
                <div className="gallery__image-overlay" />
              </div>
              <span className="gallery__image-caption">The Vocalist — Melody in the shadows</span>
            </div>
            <div className="gallery__image-wrapper reveal-scale">
              <div className="gallery__image">
                <img src="/images/26-the-barista.jpg" alt="The barista at work" loading="lazy" />
                <div className="gallery__image-overlay" />
              </div>
              <span className="gallery__image-caption">The Barista — Crafting perfection</span>
            </div>
          </div>

          <div className="gallery__editorial-row gallery__editorial-row--offset">
            <div className="gallery__image-wrapper reveal-scale">
              <div className="gallery__image">
                <img src="/images/27-the-confidantes.jpg" alt="Friends sharing secrets" loading="lazy" />
                <div className="gallery__image-overlay" />
              </div>
              <span className="gallery__image-caption">The Confidantes — Secrets over espresso</span>
            </div>
          </div>

          <div className="gallery__editorial-row gallery__editorial-row--two">
            <div className="gallery__image-wrapper reveal-scale">
              <div className="gallery__image">
                <img src="/images/28-the-dreamer.jpg" alt="Lost in thought" loading="lazy" />
                <div className="gallery__image-overlay" />
              </div>
              <span className="gallery__image-caption">The Dreamer — Lost in the ambiance</span>
            </div>
            <div className="gallery__image-wrapper reveal-scale">
              <div className="gallery__image">
                <img src="/images/29-the-reader.jpg" alt="Deep in a book" loading="lazy" />
                <div className="gallery__image-overlay" />
              </div>
              <span className="gallery__image-caption">The Reader — Pages and pour-overs</span>
            </div>
          </div>

          <div className="gallery__editorial-row gallery__editorial-row--two">
            <div className="gallery__image-wrapper reveal-scale">
              <div className="gallery__image">
                <img src="/images/02-the-vault.jpg" alt="Dimly lit private room" loading="lazy" />
                <div className="gallery__image-overlay" />
              </div>
              <span className="gallery__image-caption">The Vault — Intimate and impenetrable</span>
            </div>
            <div className="gallery__image-wrapper reveal-scale">
              <div className="gallery__image">
                <img src="/images/33-the-mirror.jpg" alt="Reflection in the mirror" loading="lazy" />
                <div className="gallery__image-overlay" />
              </div>
              <span className="gallery__image-caption">The Mirror — Reflections of the night</span>
            </div>
          </div>

          <div className="gallery__editorial-row gallery__editorial-row--two">
            <div className="gallery__image-wrapper reveal-scale">
              <div className="gallery__image">
                <img src="/images/03-live-sessions.jpg" alt="Jazz quartet performing" loading="lazy" />
                <div className="gallery__image-overlay" />
              </div>
              <span className="gallery__image-caption">Live Sessions — Jazz fills the air</span>
            </div>
            <div className="gallery__image-wrapper reveal-scale">
              <div className="gallery__image">
                <img src="/images/04-the-ritual.jpg" alt="Coffee being prepared" loading="lazy" />
                <div className="gallery__image-overlay" />
              </div>
              <span className="gallery__image-caption">The Ritual — Every pour is precision</span>
            </div>
          </div>

          <div className="gallery__editorial-row gallery__editorial-row--two">
            <div className="gallery__image-wrapper reveal-scale">
              <div className="gallery__image">
                <img src="/images/05-the-parlor.jpg" alt="Velvet seating area" loading="lazy" />
                <div className="gallery__image-overlay" />
              </div>
              <span className="gallery__image-caption">The Parlor — Velvet walls and whispers</span>
            </div>
            <div className="gallery__image-wrapper reveal-scale">
              <div className="gallery__image">
                <img src="/images/06-the-terrace.jpg" alt="Outdoor terrace at night" loading="lazy" />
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
              <div className="gallery__stack-image">
                <img src={item.image} alt={item.alt} loading="lazy" />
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
