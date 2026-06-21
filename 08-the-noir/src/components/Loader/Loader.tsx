import { useEffect, useRef } from 'react';
import { createLoaderAnimation } from '../../animations/loader';
import './Loader.scss';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const loaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      const tl = createLoaderAnimation(onComplete);
      return () => tl.kill();
    }, 200);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="loader" ref={loaderRef}>
      <div className="loader__atmosphere">
        <div className="loader__smoke loader__smoke--1" />
        <div className="loader__smoke loader__smoke--2" />
        <div className="loader__smoke loader__smoke--3" />
      </div>

      <div className="loader__spotlight" />

      <div className="loader__content">
        <div className="loader__mark">
          <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="30" cy="30" r="29" stroke="currentColor" strokeWidth="0.5" opacity="0.3" />
            <circle cx="30" cy="30" r="20" stroke="currentColor" strokeWidth="0.5" opacity="0.2" />
            <circle cx="30" cy="30" r="2" fill="currentColor" opacity="0.6" />
          </svg>
        </div>

        <div className="loader__text">
          <span className="loader__text-the">THE</span>
          <span className="loader__text-noir">NOIR</span>
        </div>

        <div className="loader__line-container">
          <div className="loader__line" />
        </div>

        <div className="loader__status">
          <span className="loader__status-text">Preparing your experience</span>
          <span className="loader__status-dots">...</span>
        </div>
      </div>

      <div className="loader__corners">
        <div className="loader__corner loader__corner--tl" />
        <div className="loader__corner loader__corner--tr" />
        <div className="loader__corner loader__corner--bl" />
        <div className="loader__corner loader__corner--br" />
      </div>
    </div>
  );
}
