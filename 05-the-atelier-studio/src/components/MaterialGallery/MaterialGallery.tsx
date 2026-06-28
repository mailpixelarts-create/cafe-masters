import { MATERIALS } from '../../utils/constants';
import './MaterialGallery.scss';

export default function MaterialGallery() {
  return (
    <section id="gallery" className="gallery section">
      <div className="container">
        <div className="gallery__header">
          <span className="section-label">04 — Material Gallery</span>
          <h2 className="gallery__heading">
            The language of<br />
            <em>materials</em>.
          </h2>
          <p className="gallery__intro">
            Concrete, wood, steel, paper, glass — every surface tells a story.
            We celebrate the raw beauty of honest materials.
          </p>
        </div>
      </div>

      <div className="gallery__masonry container">
        {MATERIALS.map((material, index) => (
          <div
            key={material.name}
            className={`gallery__item gallery__item--${index % 3 === 0 ? 'tall' : index % 3 === 1 ? 'wide' : 'standard'}`}
          >
            <div className="gallery__image-wrapper">
              <img
                src={material.image}
                alt={`${material.name} texture`}
                className="gallery__image"
                loading="lazy"
              />
              <div className="gallery__overlay">
                <span className="gallery__overlay-name">{material.name}</span>
                <span className="gallery__overlay-texture">{material.texture}</span>
              </div>
              <div className="gallery__item-number">
                {String(index + 1).padStart(2, '0')}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Construction annotations */}
      <div className="gallery__annotations container">
        <div className="gallery__annotation">
          <svg viewBox="0 0 60 60" fill="none">
            <rect x="2" y="2" width="56" height="56" stroke="#C7C4BD" strokeWidth="0.5" />
            <line x1="30" y1="2" x2="30" y2="58" stroke="#C7C4BD" strokeWidth="0.5" strokeDasharray="2 2" />
            <line x1="2" y1="30" x2="58" y2="30" stroke="#C7C4BD" strokeWidth="0.5" strokeDasharray="2 2" />
          </svg>
          <span>Material study 01</span>
        </div>
        <div className="gallery__annotation">
          <svg viewBox="0 0 60 60" fill="none">
            <circle cx="30" cy="30" r="28" stroke="#C7C4BD" strokeWidth="0.5" />
            <circle cx="30" cy="30" r="14" stroke="#C7C4BD" strokeWidth="0.5" strokeDasharray="2 2" />
          </svg>
          <span>Material study 02</span>
        </div>
      </div>
    </section>
  );
}
