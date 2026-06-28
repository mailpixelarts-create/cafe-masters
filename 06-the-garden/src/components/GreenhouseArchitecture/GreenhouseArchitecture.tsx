import { useEffect, useRef, useState } from 'react';
import './GreenhouseArchitecture.scss';

const GreenhouseArchitecture = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const scrollProgress = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));
      setRotation(scrollProgress * 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="greenhouse section">
      <div className="container">
        <div className="greenhouse__header reveal">
          <span className="greenhouse__label">Architecture</span>
          <h2 className="greenhouse__title">
            A glass cathedral<br />
            <span className="gold-accent">of botanical beauty</span>
          </h2>
        </div>

        <div className="greenhouse__content">
          <div className="greenhouse__3d reveal">
            <div
              className="greenhouse__model"
              style={{ transform: `rotateY(${rotation}deg)` }}
            >
              <div className="greenhouse__image-container">
                <img src="/images/16-iron-framework.jpg" alt="Victorian iron framework of the greenhouse" className="greenhouse__image" />
              </div>

              <div className="greenhouse__reflection" />
            </div>
          </div>

          <div className="greenhouse__details">
            <div className="greenhouse__detail reveal">
              <span className="greenhouse__detail-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 9h18M9 3v18" />
                </svg>
              </span>
              <div>
                <h4 className="greenhouse__detail-title">Victorian Framework</h4>
                <p className="greenhouse__detail-text">
                  Original 1892 wrought iron structure, meticulously restored
                </p>
              </div>
            </div>

            <div className="greenhouse__detail reveal">
              <span className="greenhouse__detail-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  <path d="M2 12h20" />
                </svg>
              </span>
              <div>
                <h4 className="greenhouse__detail-title">Tempered Glass</h4>
                <p className="greenhouse__detail-text">
                  847 individual glass panels, each hand-cut to specification
                </p>
              </div>
            </div>

            <div className="greenhouse__detail reveal">
              <span className="greenhouse__detail-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </span>
              <div>
                <h4 className="greenhouse__detail-title">Climate Control</h4>
                <p className="greenhouse__detail-text">
                  Passive ventilation maintains perfect growing conditions year-round
                </p>
              </div>
            </div>

            <div className="greenhouse__detail reveal">
              <span className="greenhouse__detail-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </span>
              <div>
                <h4 className="greenhouse__detail-title">Three Levels</h4>
                <p className="greenhouse__detail-text">
                  Ground floor café, mezzanine lounge, rooftop garden terrace
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GreenhouseArchitecture;
