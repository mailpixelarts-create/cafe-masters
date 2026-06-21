import { gsap } from 'gsap';

export function moveCursor(element: HTMLElement, x: number, y: number) {
  gsap.to(element, {
    x,
    y,
    duration: 0.15,
    ease: 'power2.out',
  });
}

export function expandCursor(element: HTMLElement) {
  gsap.to(element, {
    scale: 2.5,
    backgroundColor: 'rgba(166, 124, 82, 0.1)',
    borderColor: 'rgba(166, 124, 82, 0.4)',
    duration: 0.4,
    ease: 'power2.out',
  });

  gsap.to('.cursor__dot', {
    scale: 0,
    duration: 0.3,
    ease: 'power2.out',
  });
}

export function shrinkCursor(element: HTMLElement) {
  gsap.to(element, {
    scale: 1,
    backgroundColor: 'transparent',
    borderColor: 'var(--color-bronze)',
    duration: 0.4,
    ease: 'power2.out',
  });

  gsap.to('.cursor__dot', {
    scale: 1,
    duration: 0.3,
    ease: 'power2.out',
  });
}

export function hideCursor(element: HTMLElement) {
  gsap.to(element, {
    opacity: 0,
    duration: 0.3,
    ease: 'power2.out',
  });
}

export function showCursor(element: HTMLElement) {
  gsap.to(element, {
    opacity: 1,
    duration: 0.3,
    ease: 'power2.out',
  });
}
