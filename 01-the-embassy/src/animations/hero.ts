import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createHeroAnimation(): gsap.core.Timeline {
  const tl = gsap.timeline({ delay: 0.2 });

  // Blueprint draws itself — architectural line reveal
  tl.to('.hero__blueprint', {
    opacity: 1,
    duration: 0.5,
    ease: 'power2.out',
  }, 0);

  // Grid lines fade in
  tl.to('.hero__grid-line', {
    opacity: 1,
    duration: 1,
    stagger: 0.1,
    ease: 'power2.out',
  }, 0.3);

  // Facade draws
  tl.to('.hero__facade', {
    strokeDashoffset: 0,
    duration: 2,
    ease: 'power2.inOut',
  }, 0.5);

  // Inner draws
  tl.to('.hero__inner', {
    strokeDashoffset: 0,
    duration: 1.5,
    ease: 'power2.inOut',
  }, 1);

  // Columns draw
  tl.to('.hero__column', {
    strokeDashoffset: 0,
    duration: 1,
    stagger: 0.15,
    ease: 'power2.out',
  }, 1.2);

  // Pediment draws
  tl.to('.hero__pediment', {
    strokeDashoffset: 0,
    duration: 1.2,
    ease: 'power2.inOut',
  }, 1.5);

  // Door draws
  tl.to('.hero__door', {
    strokeDashoffset: 0,
    duration: 0.8,
    ease: 'power2.out',
  }, 2);

  // Door handle appears
  tl.to('.hero__door-handle', {
    opacity: 1,
    duration: 0.3,
    ease: 'power2.out',
  }, 2.5);

  // Passport stamp appears
  tl.to('.hero__passport', {
    opacity: 0.7,
    duration: 0.5,
    ease: 'back.out(1.7)',
  }, 2.8);

  // Tag reveals
  tl.to('.hero__tag', {
    opacity: 1,
    duration: 0.8,
    ease: 'power2.out',
  }, 1.5);

  // Title lines reveal one by one
  tl.to('.hero__title-line', {
    y: 0,
    opacity: 1,
    stagger: 0.15,
    duration: 1,
    ease: 'power3.out',
  }, 2);

  // Divider
  tl.to('.hero__divider', {
    opacity: 1,
    duration: 0.6,
    ease: 'power2.out',
  }, 2.8);
  tl.to('.hero__divider-line', {
    scaleX: 1,
    duration: 0.8,
    ease: 'power3.inOut',
  }, 2.9);
  tl.to('.hero__divider-emblem', {
    scale: 1,
    rotation: 0,
    duration: 0.5,
    ease: 'back.out(1.7)',
  }, 3.2);

  // Subtitle
  tl.to('.hero__subtitle', {
    opacity: 1,
    duration: 0.8,
    ease: 'power2.out',
  }, 3);

  // Actions
  tl.to('.hero__actions', {
    opacity: 1,
    duration: 0.8,
    ease: 'power2.out',
  }, 3.2);

  // Meta
  tl.to('.hero__meta', {
    opacity: 1,
    duration: 0.8,
    ease: 'power2.out',
  }, 3.4);

  // Scroll indicator
  tl.to('.hero__scroll-indicator', {
    opacity: 0.5,
    duration: 0.6,
    ease: 'power2.out',
  }, 3.6);

  // Coordinates
  tl.to('.hero__coordinates', {
    opacity: 1,
    duration: 0.8,
    ease: 'power2.out',
  }, 3.8);

  // Corners
  tl.to('.hero__corner', {
    opacity: 0.3,
    duration: 0.5,
    stagger: 0.1,
    ease: 'power2.out',
  }, 3.5);

  return tl;
}

export function createHeroParallax(): void {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  // Blueprint fades on scroll
  gsap.to('.hero__blueprint', {
    opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: '50% top',
      scrub: 1,
    },
  });

  // Content parallax
  gsap.to('.hero__content', {
    y: 120,
    opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5,
    },
  });

  // Scroll indicator fades
  gsap.to('.hero__scroll-indicator', {
    opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: '15% top',
      scrub: 1,
    },
  });
}
