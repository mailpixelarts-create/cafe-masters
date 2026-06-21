import { useEffect, useRef } from 'react';
import { createLoaderAnimation } from '../../animations/loader';
import './Loader.scss';

interface LoaderProps {
  onComplete: () => void;
  isVisible: boolean;
}

export default function Loader({ onComplete, isVisible }: LoaderProps) {
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isVisible) return;
    const tl = createLoaderAnimation(onComplete);
    return () => {
      tl.kill();
    };
  }, [isVisible, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="loader" ref={loaderRef}>
      <div className="loader__blueprint-grid">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="loader__grid-line" />
        ))}
      </div>

      <div className="loader__content">
        <div className="loader__architectural">
          <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="80" className="loader__circle loader__circle--outer" />
            <circle cx="100" cy="100" r="60" className="loader__circle loader__circle--inner" />
            <path d="M60 140 L100 60 L140 140" className="loader__triangle" />
            <line x1="100" y1="60" x2="100" y2="140" className="loader__center-line" />
          </svg>
        </div>

        <div className="loader__text">
          <span className="loader__name-the">THE</span>
          <span className="loader__name-embassy">EMBASSY</span>
        </div>

        <div className="loader__line-container">
          <div className="loader__line" />
        </div>

        <div className="loader__status">
          <span>International Cultural Café</span>
        </div>

        <div className="loader__year">
          <span className="loader__year-prefix">EST.</span>
          <span className="loader__year-value">2025</span>
        </div>
      </div>
    </div>
  );
}
