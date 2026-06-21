import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ImageReveal.scss';

gsap.registerPlugin(ScrollTrigger);

interface ImageRevealProps {
  src: string;
  alt: string;
  reveal?: 'clip' | 'scale' | 'wipe-left' | 'wipe-right' | 'wipe-down' | 'wipe-up' | 'fade';
  className?: string;
  parallax?: boolean;
  overlay?: boolean;
}

export default function ImageReveal({
  src,
  alt,
  reveal = 'clip',
  className = '',
  parallax = false,
  overlay = true,
}: ImageRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !imageRef.current) return;

    const container = containerRef.current;
    const image = imageRef.current;

    // Reveal animation
    const fromVars: gsap.TweenVars = { opacity: 0 };
    const toVars: gsap.TweenVars = {
      opacity: 1,
      duration: 1.4,
      ease: 'power4.inOut',
      scrollTrigger: {
        trigger: container,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    };

    switch (reveal) {
      case 'clip':
        fromVars.clipPath = 'inset(15% 15% 15% 15%)';
        toVars.clipPath = 'inset(0% 0% 0% 0%)';
        break;
      case 'scale':
        fromVars.scale = 1.3;
        fromVars.filter = 'blur(10px)';
        toVars.scale = 1;
        toVars.filter = 'blur(0px)';
        break;
      case 'wipe-left':
        fromVars.clipPath = 'inset(0 100% 0 0)';
        toVars.clipPath = 'inset(0 0% 0 0)';
        break;
      case 'wipe-right':
        fromVars.clipPath = 'inset(0 0 0 100%)';
        toVars.clipPath = 'inset(0 0 0 0%)';
        break;
      case 'wipe-down':
        fromVars.clipPath = 'inset(0 0 100% 0)';
        toVars.clipPath = 'inset(0 0 0% 0)';
        break;
      case 'wipe-up':
        fromVars.clipPath = 'inset(100% 0 0 0)';
        toVars.clipPath = 'inset(0% 0 0 0)';
        break;
      case 'fade':
        fromVars.y = 30;
        toVars.y = 0;
        break;
    }

    gsap.fromTo(image, fromVars, toVars);

    // Parallax on scroll
    if (parallax) {
      gsap.to(image.querySelector('img'), {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, [reveal, parallax]);

  return (
    <div className={`image-reveal ${className}`} ref={containerRef}>
      <div className="image-reveal__wrapper" ref={imageRef}>
        <img src={src} alt={alt} className="image-reveal__image" loading="lazy" />
        {overlay && <div className="image-reveal__overlay" />}
      </div>
    </div>
  );
}
