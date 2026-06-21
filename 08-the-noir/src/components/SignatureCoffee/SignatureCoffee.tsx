import { useState } from 'react';
import { useScrollTrigger } from '../../hooks/useScrollTrigger';
import { SIGNATURE_COFFEES } from '../../utils/constants';
import './SignatureCoffee.scss';

export default function SignatureCoffee() {
  const sectionRef = useScrollTrigger<HTMLElement>();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="signature-coffee" id="signature-coffee" ref={sectionRef}>
      <div className="signature-coffee__container">
        <div className="signature-coffee__header reveal">
          <span className="signature-coffee__label">Signature Collection</span>
          <h2 className="signature-coffee__title">
            Six Expressions<br />of Darkness
          </h2>
          <div className="signature-coffee__divider" />
        </div>

        <div className="signature-coffee__grid">
          {SIGNATURE_COFFEES.map((coffee, i) => (
            <div
              key={coffee.name}
              className={`signature-coffee__card reveal ${hoveredIndex === i ? 'signature-coffee__card--active' : ''}`}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="signature-coffee__card-inner">
                <div className="signature-coffee__card-header">
                  <span className="signature-coffee__card-number">0{i + 1}</span>
                  <div className="signature-coffee__card-intensity">
                    {Array.from({ length: 5 }, (_, j) => (
                      <div
                        key={j}
                        className={`signature-coffee__intensity-dot ${j < coffee.intensity ? 'signature-coffee__intensity-dot--active' : ''}`}
                      />
                    ))}
                  </div>
                </div>

                <h3 className="signature-coffee__card-name">{coffee.name}</h3>
                <p className="signature-coffee__card-origin">{coffee.origin}</p>

                <div className="signature-coffee__card-line" />

                <p className="signature-coffee__card-description">{coffee.description}</p>

                <div className="signature-coffee__card-notes">
                  {coffee.notes.split(', ').map((note) => (
                    <span key={note} className="signature-coffee__card-note">{note}</span>
                  ))}
                </div>

                <div className="signature-coffee__card-footer">
                  <span className="signature-coffee__card-price">${coffee.price}</span>
                  <span className="signature-coffee__card-currency">USD</span>
                </div>

                <div className="signature-coffee__card-steam">
                  <div className="signature-coffee__steam-line signature-coffee__steam-line--1" />
                  <div className="signature-coffee__steam-line signature-coffee__steam-line--2" />
                  <div className="signature-coffee__steam-line signature-coffee__steam-line--3" />
                </div>

                <div className="signature-coffee__card-glow" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
