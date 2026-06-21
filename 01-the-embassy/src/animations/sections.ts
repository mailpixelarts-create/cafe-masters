import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

interface RevealOptions {
  y?: number;
  x?: number;
  opacity?: number;
  duration?: number;
  delay?: number;
  ease?: string;
  stagger?: number;
  start?: string;
}

export function revealOnScroll(
  element: HTMLElement,
  options: RevealOptions = {}
) {
  const {
    y = 60,
    x = 0,
    opacity = 0,
    duration = 1.2,
    delay = 0,
    ease = 'power3.out',
    start = 'top 85%',
  } = options;

  gsap.set(element, { y, x, opacity });

  return gsap.to(element, {
    y: 0,
    x: 0,
    opacity: 1,
    duration,
    delay,
    ease,
    scrollTrigger: {
      trigger: element,
      start,
      toggleActions: 'play none none reverse',
    },
  });
}

export function revealTextOnScroll(
  element: HTMLElement,
  options: RevealOptions = {}
) {
  const {
    duration = 1.2,
    delay = 0,
    ease = 'power3.out',
    start = 'top 85%',
  } = options;

  const split = new SplitType(element, { types: 'chars,words' });

  gsap.set(split.chars, { opacity: 0, y: 40 });

  return gsap.to(split.chars, {
    opacity: 1,
    y: 0,
    duration,
    delay,
    ease,
    stagger: 0.02,
    scrollTrigger: {
      trigger: element,
      start,
      toggleActions: 'play none none reverse',
    },
  });
}

export function revealLinesOnScroll(
  element: HTMLElement,
  options: RevealOptions = {}
) {
  const {
    duration = 1.2,
    delay = 0,
    ease = 'power4.out',
    start = 'top 85%',
  } = options;

  const split = new SplitType(element, { types: 'lines' });

  gsap.set(split.lines, { y: '100%', opacity: 0 });

  return gsap.to(split.lines, {
    y: '0%',
    opacity: 1,
    duration,
    delay,
    ease,
    stagger: 0.1,
    scrollTrigger: {
      trigger: element,
      start,
      toggleActions: 'play none none reverse',
    },
  });
}

export function parallaxOnScroll(
  element: HTMLElement,
  options: { distance?: number; start?: string; scrub?: boolean } = {}
) {
  const { distance = 100, start = 'top bottom', scrub = true } = options;

  return gsap.to(element, {
    y: distance,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start,
      end: 'bottom top',
      scrub,
    },
  });
}

export function staggerRevealOnScroll(
  elements: HTMLElement[],
  options: RevealOptions = {}
) {
  const {
    y = 50,
    opacity = 0,
    duration = 1,
    stagger = 0.1,
    ease = 'power3.out',
    start = 'top 85%',
  } = options;

  gsap.set(elements, { y, opacity });

  return gsap.to(elements, {
    y: 0,
    opacity: 1,
    duration,
    ease,
    stagger,
    scrollTrigger: {
      trigger: elements[0]?.parentElement,
      start,
      toggleActions: 'play none none reverse',
    },
  });
}

export function horizontalScroll(
  container: HTMLElement,
  scrollAmount: number
) {
  return gsap.to(container, {
    x: scrollAmount,
    ease: 'none',
    scrollTrigger: {
      trigger: container.parentElement,
      start: 'top top',
      end: () => `+=${scrollAmount}`,
      scrub: 1,
      pin: true,
      anticipatePin: 1,
    },
  });
}
