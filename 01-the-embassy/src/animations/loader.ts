import gsap from 'gsap';

export function createLoaderAnimation(onComplete: () => void): gsap.core.Timeline {
  const tl = gsap.timeline({ onComplete });

  // Blueprint grid appears
  tl.to('.loader__blueprint-grid', {
    opacity: 1,
    duration: 0.8,
    ease: 'power2.out',
  }, 0);

  // Architectural symbol appears
  tl.to('.loader__architectural', {
    opacity: 1,
    duration: 0.5,
    ease: 'power2.out',
  }, 0.3);

  // Circles draw
  tl.to('.loader__circle', {
    strokeDashoffset: 0,
    duration: 1.5,
    stagger: 0.2,
    ease: 'power2.inOut',
  }, 0.5);

  // Triangle draws
  tl.to('.loader__triangle', {
    strokeDashoffset: 0,
    duration: 1,
    ease: 'power2.inOut',
  }, 1);

  // Center line draws
  tl.to('.loader__center-line', {
    strokeDashoffset: 0,
    duration: 0.6,
    ease: 'power2.out',
  }, 1.5);

  // Text appears
  tl.to('.loader__text', {
    opacity: 1,
    duration: 0.8,
    ease: 'power2.out',
  }, 1.2);

  // Line draws across
  tl.to('.loader__line-container', {
    opacity: 1,
    duration: 0.3,
    ease: 'power2.out',
  }, 1.8);
  tl.to('.loader__line', {
    x: 0,
    duration: 1,
    ease: 'power3.inOut',
  }, 1.9);

  // Status text
  tl.to('.loader__status', {
    opacity: 1,
    duration: 0.5,
    ease: 'power2.out',
  }, 2.2);

  // Year
  tl.to('.loader__year', {
    opacity: 1,
    duration: 0.4,
    ease: 'power2.out',
  }, 2.4);

  // Exit sequence
  tl.to('.loader__architectural', {
    scale: 1.2,
    opacity: 0,
    duration: 0.6,
    ease: 'power2.in',
  }, '+=0.3');

  tl.to('.loader__text', {
    y: -20,
    opacity: 0,
    duration: 0.5,
    ease: 'power3.in',
  }, '-=0.4');

  tl.to('.loader__line-container', {
    scaleX: 0,
    opacity: 0,
    duration: 0.4,
    ease: 'power3.in',
  }, '-=0.3');

  tl.to('.loader__status, .loader__year', {
    opacity: 0,
    duration: 0.3,
    ease: 'power2.in',
  }, '-=0.2');

  tl.to('.loader__blueprint-grid', {
    opacity: 0,
    duration: 0.5,
    ease: 'power2.in',
  }, '-=0.2');

  tl.to('.loader', {
    opacity: 0,
    duration: 0.6,
    ease: 'power2.inOut',
  }, '-=0.2');

  tl.set('.loader', { display: 'none' });

  return tl;
}
