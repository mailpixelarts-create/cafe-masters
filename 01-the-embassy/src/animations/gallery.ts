import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function parallaxImage(element: HTMLElement) {
  const img = element.querySelector('img');
  if (!img) return;

  gsap.set(img, { scale: 1.3, y: -50 });

  return gsap.to(img, {
    scale: 1,
    y: 50,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });
}

export function revealGalleryItem(element: HTMLElement, index: number) {
  gsap.set(element, {
    opacity: 0,
    y: 80,
    scale: 0.95,
  });

  return gsap.to(element, {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 1.2,
    ease: 'power3.out',
    delay: index * 0.15,
    scrollTrigger: {
      trigger: element,
      start: 'top 90%',
      toggleActions: 'play none none reverse',
    },
  });
}

export function masonryLayout(container: HTMLElement) {
  const items = container.querySelectorAll('.gallery__item');

  items.forEach((item, i) => {
    const isLarge = i % 5 === 0 || i % 5 === 3;

    if (isLarge) {
      (item as HTMLElement).style.gridRow = 'span 2';
    }

    revealGalleryItem(item as HTMLElement, i);
  });
}

export function imageZoomOnHover(element: HTMLElement) {
  const img = element.querySelector('img');
  if (!img) return;

  element.addEventListener('mouseenter', () => {
    gsap.to(img, {
      scale: 1.08,
      duration: 0.8,
      ease: 'power2.out',
    });
  });

  element.addEventListener('mouseleave', () => {
    gsap.to(img, {
      scale: 1,
      duration: 0.8,
      ease: 'power2.out',
    });
  });
}
