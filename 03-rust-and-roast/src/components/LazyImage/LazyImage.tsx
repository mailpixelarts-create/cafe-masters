import { useEffect, useRef, useState } from 'react';
import './LazyImage.scss';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Derives optimized WebP paths from a source path.
 * e.g. '/images/image-01-silhouette-i.png' =>
 *   { webp400: '/images/optimized/image-01-silhouette-i-400w.webp', ... }
 */
function getOptimizedPaths(src: string) {
  const dir = src.substring(0, src.lastIndexOf('/'));
  const name = src.substring(src.lastIndexOf('/') + 1, src.lastIndexOf('.'));
  const prefix = `${dir}/optimized/${name}`;
  return {
    webp400: `${prefix}-400w.webp`,
    webp800: `${prefix}-800w.webp`,
    webp1200: `${prefix}-1200w.webp`,
    webpFull: `${prefix}-full.webp`,
    original: src
  };
}

const LazyImage = ({ src, alt, className = '' }: LazyImageProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { rootMargin: '200px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const paths = getOptimizedPaths(src);

  return (
    <div ref={containerRef} className={`lazy-image ${className}`}>
      <picture>
        <source
          type="image/webp"
          srcSet={isVisible ? `${paths.webp400} 400w, ${paths.webp800} 800w, ${paths.webp1200} 1200w, ${paths.webpFull} 1600w` : undefined}
          sizes="(max-width: 480px) 100vw, (max-width: 768px) 50vw, 33vw"
        />
        <img
          src={isVisible ? paths.original : undefined}
          alt={alt}
          className="lazy-image__img"
        />
      </picture>
    </div>
  );
};

export default LazyImage;
