import { useEffect, useRef } from 'react';
import { revealOnScroll, parallaxOnScroll, revealTextOnScroll } from '../../animations/sections';
import './Architecture.scss';

export default function Architecture() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const image1Ref = useRef<HTMLDivElement>(null);
  const image2Ref = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headingRef.current) revealTextOnScroll(headingRef.current);
    if (textRef.current) revealOnScroll(textRef.current, { y: 50, delay: 0.2 });
    if (image1Ref.current) {
      revealOnScroll(image1Ref.current, { y: 60 });
      parallaxOnScroll(image1Ref.current.querySelector('.architecture__img') as HTMLElement, { distance: -40 });
    }
    if (image2Ref.current) {
      revealOnScroll(image2Ref.current, { y: 80, delay: 0.2 });
      parallaxOnScroll(image2Ref.current.querySelector('.architecture__img') as HTMLElement, { distance: -60 });
    }
  }, []);

  return (
    <section className="architecture" ref={sectionRef}>
      <div className="container">
        <div className="architecture__header">
          <span className="architecture__label label">Architecture & Design</span>
          <h2 className="architecture__heading" ref={headingRef}>
            Every surface tells a story.
            Every corner invites you to stay.
          </h2>
          <p className="architecture__text" ref={textRef}>
            Designed by Atelier Voss in collaboration with Japanese master
            carpenter Kenji Yamamoto, The Embassy is a dialogue between
            Eastern minimalism and Western grandeur. Travertine floors,
            hand-forged brass fixtures, and a 12-metre Calacatta marble bar
            create a space that is both monumental and intimately human.
          </p>
        </div>

        <div className="architecture__gallery">
          <div className="architecture__image architecture__image--large" ref={image1Ref}>
            <div className="architecture__img image-hover">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"
                alt="The Grand Hall interior with marble bar and brass fixtures"
                loading="lazy"
              />
            </div>
            <span className="architecture__caption caption">The Grand Hall — 12-metre marble bar</span>
          </div>

          <div className="architecture__image architecture__image--small" ref={image2Ref}>
            <div className="architecture__img image-hover">
              <img
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80"
                alt="The Library reading room with floor-to-ceiling shelves"
                loading="lazy"
              />
            </div>
            <span className="architecture__caption caption">The Library — 3,000 curated volumes</span>
          </div>
        </div>

        <div className="architecture__stats">
          <div className="architecture__stat">
            <span className="architecture__stat-number">2,400</span>
            <span className="architecture__stat-unit">m²</span>
            <span className="architecture__stat-label">Total Floor Area</span>
          </div>
          <div className="architecture__stat">
            <span className="architecture__stat-number">12</span>
            <span className="architecture__stat-unit">m</span>
            <span className="architecture__stat-label">Marble Bar Length</span>
          </div>
          <div className="architecture__stat">
            <span className="architecture__stat-number">3,000</span>
            <span className="architecture__stat-unit">+</span>
            <span className="architecture__stat-label">Books in the Library</span>
          </div>
          <div className="architecture__stat">
            <span className="architecture__stat-number">4</span>
            <span className="architecture__stat-unit"></span>
            <span className="architecture__stat-label">Signature Spaces</span>
          </div>
        </div>
      </div>
    </section>
  );
}
