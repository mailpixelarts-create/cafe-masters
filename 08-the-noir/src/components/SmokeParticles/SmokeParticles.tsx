import { useEffect, useRef } from 'react';
import './SmokeParticles.scss';

interface SmokeParticlesProps {
  density?: number;
  color?: string;
  scrollReactive?: boolean;
}

export default function SmokeParticles({ 
  density = 30,
  color = 'brass',
  scrollReactive = true 
}: SmokeParticlesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !scrollReactive) return;

    const container = containerRef.current;
    let scrollY = 0;
    let animationId: number;

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const animate = () => {
      const particles = container.querySelectorAll('.smoke-particle');
      particles.forEach((particle, i) => {
        const speed = 0.5 + (i % 5) * 0.2;
        const offset = scrollY * speed * 0.1;
        const opacity = Math.max(0, 0.3 - (scrollY * 0.001));
        
        (particle as HTMLElement).style.transform = `translateY(${-offset}px)`;
        (particle as HTMLElement).style.opacity = String(opacity);
      });
      animationId = requestAnimationFrame(animate);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    animate();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationId);
    };
  }, [scrollReactive]);

  return (
    <div className="smoke-particles" ref={containerRef}>
      {Array.from({ length: density }).map((_, i) => (
        <div
          key={i}
          className={`smoke-particle smoke-particle--${color}`}
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${6 + Math.random() * 6}s`,
          }}
        />
      ))}
    </div>
  );
}
