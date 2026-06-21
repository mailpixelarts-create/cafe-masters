import gsap from 'gsap';

export function createLoaderAnimation(
  onComplete: () => void
): gsap.Timeline {
  const tl = gsap.timeline({ onComplete });

  tl.set('.loader', { opacity: 1 });

  // Smoke atmosphere builds
  tl.to('.loader__smoke--1', {
    opacity: 0.8, scale: 1.2, duration: 3, ease: 'power1.inOut'
  }, 0);
  tl.to('.loader__smoke--2', {
    opacity: 0.6, scale: 1.1, duration: 3.5, ease: 'power1.inOut'
  }, 0.3);
  tl.to('.loader__smoke--3', {
    opacity: 0.5, scale: 1.15, duration: 4, ease: 'power1.inOut'
  }, 0.5);

  // Corners appear
  tl.to('.loader__corner', {
    opacity: 0.5, duration: 0.8, ease: 'power2.out', stagger: 0.1
  }, 0.5);

  // Mark rotates in
  tl.to('.loader__mark', {
    opacity: 0.7, scale: 1, rotation: 0, duration: 1.5, ease: 'power3.out'
  }, 0.8);

  // Mark pulses
  tl.to('.loader__mark', {
    scale: 1.05, duration: 1.5, ease: 'sine.inOut', repeat: -1, yoyo: true
  }, 2);

  // Text fades in
  tl.to('.loader__text', {
    opacity: 1, duration: 1, ease: 'power2.out'
  }, 1.5);

  // Line draws across
  tl.to('.loader__line-container', {
    opacity: 1, duration: 0.5, ease: 'power2.out'
  }, 2);
  tl.to('.loader__line', {
    x: 0, duration: 1.2, ease: 'power3.inOut'
  }, 2.1);

  // Status text
  tl.to('.loader__status', {
    opacity: 1, duration: 0.6, ease: 'power2.out'
  }, 2.5);

  // Spotlight expands
  tl.to('.loader__spotlight', {
    opacity: 0.2, scale: 2.5, duration: 2, ease: 'power2.out'
  }, 2);

  // Exit sequence
  tl.to('.loader__mark', {
    scale: 1.2, opacity: 0, duration: 0.8, ease: 'power2.in'
  }, '+=0.5');
  tl.to('.loader__text', {
    y: -30, opacity: 0, duration: 0.8, ease: 'power3.in'
  }, '-=0.6');
  tl.to('.loader__line-container', {
    scaleX: 0, opacity: 0, duration: 0.6, ease: 'power3.in'
  }, '-=0.5');
  tl.to('.loader__status', {
    opacity: 0, duration: 0.4, ease: 'power2.in'
  }, '-=0.4');
  tl.to('.loader__corner', {
    opacity: 0, duration: 0.5, ease: 'power2.in'
  }, '-=0.3');

  // Smoke expands outward
  tl.to('.loader__smoke', {
    scale: 3, opacity: 0, duration: 1.2, ease: 'power2.in'
  }, '-=0.8');

  // Final blackout
  tl.to('.loader', {
    opacity: 0, duration: 0.8, ease: 'power2.inOut'
  }, '-=0.4');

  tl.set('.loader', { display: 'none' });

  return tl;
}
