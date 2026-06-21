import { useEffect, useRef } from 'react';
import { revealOnScroll, parallaxOnScroll, revealTextOnScroll } from '../../animations/sections';
import { SIGNATURE_SPACES } from '../../utils/constants';
import './SignatureSpaces.scss';

const SPACE_IMAGES = [
  'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1000&q=80',
  'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000&q=80',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80',
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1000&q=80',
];

export default function SignatureSpaces() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const spacesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headingRef.current) revealTextOnScroll(headingRef.current);

    if (spacesRef.current) {
      const spaces = Array.from(spacesRef.current.querySelectorAll('.spaces__item'));
      spaces.forEach((space, i) => {
        revealOnScroll(space as HTMLElement, { y: 80, delay: i * 0.1 });
        const img = space.querySelector('.spaces__img') as HTMLElement;
        if (img) parallaxOnScroll(img, { distance: -50 });
      });
    }
  }, []);

  return (
    <section className="spaces" id="spaces">
      <div className="container">
        <div className="spaces__header">
          <span className="spaces__label label">Signature Spaces</span>
          <h2 className="spaces__heading" ref={headingRef}>
            Four spaces. Four moods. One embassy.
          </h2>
        </div>

        <div className="spaces__list" ref={spacesRef}>
          {SIGNATURE_SPACES.map((space, i) => (
            <article key={space.name} className="spaces__item">
              <div className="spaces__item-image">
                <div className="spaces__img image-hover">
                  <img
                    src={SPACE_IMAGES[i]}
                    alt={space.name}
                    loading="lazy"
                  />
                </div>
                <span className="spaces__item-capacity caption">{space.capacity}</span>
              </div>

              <div className="spaces__item-content">
                <div className="spaces__item-header">
                  <span className="spaces__item-index">0{i + 1}</span>
                  <span className="spaces__item-dash">—</span>
                  <span className="spaces__item-subtitle caption">{space.subtitle}</span>
                </div>
                <h3 className="spaces__item-name">{space.name}</h3>
                <p className="spaces__item-description">{space.description}</p>
                <a href="#reservation" className="spaces__item-link">
                  <span>Enquire</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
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
