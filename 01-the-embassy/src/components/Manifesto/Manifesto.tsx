import { useEffect, useRef } from 'react';
import { revealTextOnScroll, revealOnScroll } from '../../animations/sections';
import './Manifesto.scss';

export default function Manifesto() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const signatureRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (headingRef.current) revealTextOnScroll(headingRef.current);
    if (bodyRef.current) revealOnScroll(bodyRef.current, { y: 40, delay: 0.3 });
    if (signatureRef.current) revealOnScroll(signatureRef.current, { y: 30, delay: 0.6 });
    if (lineRef.current) revealOnScroll(lineRef.current, { y: 0, delay: 0.2 });
  }, []);

  return (
    <section className="manifesto" id="manifesto">
      <div className="container">
        <div className="manifesto__grid">
          <div className="manifesto__left">
            <span className="manifesto__label label">Our Manifesto</span>
            <div className="manifesto__line" ref={lineRef} />
          </div>

          <div className="manifesto__right">
            <h2 className="manifesto__heading" ref={headingRef}>
              We believe in the power of a slow morning. In the ritual of
              preparation. In the conversation that begins with a shared cup
              and ends with a changed perspective.
            </h2>

            <div className="manifesto__body" ref={bodyRef}>
              <p>
                The Embassy was founded on a simple conviction: that the world's
                greatest ideas have always been born over coffee. From the
                intellectual salons of Vienna to the diplomatic cafés of
                Constantinople, the act of sitting together — truly sitting
                together — has always been an act of cultural significance.
              </p>
              <p>
                We have created a space that honours this tradition while
                speaking to the present moment. Every detail, from the curve
                of our ceramic cups to the acoustics of our reading room,
                has been considered with the same care a diplomat brings to
                a negotiation.
              </p>
              <p>
                The Embassy is not merely a café. It is a living room for the
                world. A place where the Ambassador meets the artist, where
                the scholar meets the entrepreneur, where the morning espresso
                becomes the evening's most important conversation.
              </p>
            </div>

            <div className="manifesto__signature" ref={signatureRef}>
              <span className="manifesto__signature-dash">—</span>
              <div className="manifesto__signature-text">
                <span className="manifesto__signature-name">Norman James</span>
                <span className="manifesto__signature-title">Founder & Cultural Director</span>
              </div>
            </div>
          </div>
        </div>

        <div className="manifesto__bottom">
          <div className="manifesto__bottom-item">
            <span className="manifesto__bottom-number">01</span>
            <span className="manifesto__bottom-text">Coffee as Ceremony</span>
          </div>
          <div className="manifesto__bottom-item">
            <span className="manifesto__bottom-number">02</span>
            <span className="manifesto__bottom-text">Space as Dialogue</span>
          </div>
          <div className="manifesto__bottom-item">
            <span className="manifesto__bottom-number">03</span>
            <span className="manifesto__bottom-text">Culture as Connection</span>
          </div>
        </div>
      </div>
    </section>
  );
}
