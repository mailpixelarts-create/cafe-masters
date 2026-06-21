import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './DepthLayer.scss';

gsap.registerPlugin(ScrollTrigger);

interface DepthLayerProps {
  children: React.ReactNode;
  speed?: number;
  z?: number;
  className?: string;
}

export default function DepthLayer({ 
  children, 
  speed = 0.5,
  z = 0,
  className = '' 
}: DepthLayerProps) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!layerRef.current) return;

    const layer = layerRef.current;

    gsap.to(layer, {
      y: -50 * speed,
      ease: 'none',
      scrollTrigger: {
        trigger: layer,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1.5,
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, [speed]);

  return (
    <div 
      className={`depth-layer depth-layer--z${z} ${className}`} 
      ref={layerRef}
    >
      {children}
    </div>
  );
}
