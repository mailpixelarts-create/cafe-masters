import { useScrollTrigger } from '../../hooks/useScrollTrigger';
import './Philosophy.scss';

export default function Philosophy() {
  const sectionRef = useScrollTrigger<HTMLElement>();

  return (
    <section className="philosophy" id="philosophy" ref={sectionRef}>
      <div className="philosophy__container">
        <div className="philosophy__header reveal">
          <span className="philosophy__label">Our Philosophy</span>
          <div className="philosophy__divider" />
        </div>

        <div className="philosophy__split">
          <div className="philosophy__split-left reveal">
            <h2 className="philosophy__split-text">
              We believe coffee is an act of ritual, not convenience. Every cup is a ceremony, every sip a meditation.
            </h2>
          </div>
          <div className="philosophy__split-right">
            <div className="philosophy__detail reveal">
              <span className="philosophy__detail-number">01</span>
              <div className="philosophy__detail-content">
                <h3>Darkness as Design</h3>
                <p>We embrace the night. In shadow, we find clarity. In darkness, we discover flavor.</p>
              </div>
            </div>
            <div className="philosophy__detail reveal">
              <span className="philosophy__detail-number">02</span>
              <div className="philosophy__detail-content">
                <h3>Sound as Atmosphere</h3>
                <p>Jazz is not background music. It is the heartbeat of The Noir.</p>
              </div>
            </div>
            <div className="philosophy__detail reveal">
              <span className="philosophy__detail-number">03</span>
              <div className="philosophy__detail-content">
                <h3>Time as Luxury</h3>
                <p>We do not rush. We do not hurry. We savor every moment.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="philosophy__quote-container reveal">
          <div className="philosophy__quote-mark">"</div>
          <blockquote className="philosophy__quote">
            In the space between darkness and light, between silence and sound, we find the perfect cup.
          </blockquote>
          <div className="philosophy__quote-attribution">
            <div className="philosophy__quote-line" />
            <span>The Noir Manifesto</span>
          </div>
        </div>
      </div>

      <div className="philosophy__bg-text" aria-hidden="true">NOIR</div>
    </section>
  );
}
