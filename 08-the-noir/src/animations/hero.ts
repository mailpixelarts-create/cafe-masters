import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function createHeroAnimation(): gsap.Timeline {
  const tl = gsap.timeline({ delay: 0.2 });

  // Frame lines draw in
  tl.to('.hero__frame-line--top', {
    scaleX: 1, opacity: 1, duration: 1.4, ease: 'power3.inOut'
  });
  tl.to('.hero__frame-line--right', {
    scaleY: 1, opacity: 1, duration: 1.2, ease: 'power3.inOut'
  }, '-=1');
  tl.to('.hero__frame-line--bottom', {
    scaleX: 1, opacity: 1, duration: 1.4, ease: 'power3.inOut'
  }, '-=0.8');
  tl.to('.hero__frame-line--left', {
    scaleY: 1, opacity: 1, duration: 1.2, ease: 'power3.inOut'
  }, '-=1');

  // Light leaks fade in
  tl.to('.hero__light-leak--1', {
    opacity: 0.6, duration: 3, ease: 'power1.inOut'
  }, 0.5);
  tl.to('.hero__light-leak--2', {
    opacity: 0.5, duration: 3.5, ease: 'power1.inOut'
  }, 0.8);

  // Smoke elements drift
  const smokes = document.querySelectorAll('.hero__smoke');
  smokes.forEach((smoke, i) => {
    tl.to(smoke, {
      opacity: 0.12 + (i * 0.02),
      y: -(80 + i * 25),
      x: (i % 2 === 0 ? 1 : -1) * (15 + i * 5),
      duration: 6 + i * 1.5,
      ease: 'power1.out',
      repeat: -1,
      yoyo: true,
    }, 0.3 + i * 0.3);
  });

  // Ember particles float up
  const embers = document.querySelectorAll('.hero__ember-particle');
  embers.forEach((ember, i) => {
    tl.to(ember, {
      opacity: 0.8,
      duration: 0.3,
      ease: 'power2.out',
    }, 0.5 + i * 0.15);

    gsap.to(ember, {
      y: -(60 + Math.random() * 80),
      x: (Math.random() - 0.5) * 40,
      opacity: 0,
      duration: 3 + Math.random() * 2,
      ease: 'power1.out',
      repeat: -1,
      delay: 1 + i * 0.3,
    });
  });

  // Overline reveals
  tl.to('.hero__overline', {
    opacity: 1, duration: 0.8, ease: 'power2.out'
  }, 1.2);

  // Title "THE" slides up
  tl.to('.hero__title-word:not(.hero__title-word--main)', {
    y: 0, opacity: 1, duration: 0.8, ease: 'power3.out'
  }, 1.4);

  // Title "NOIR" — dramatic reveal with blur
  tl.to('.hero__title-word--main', {
    y: 0, opacity: 1, duration: 1.2, ease: 'power4.out'
  }, 1.6);

  // Subtle text shadow pulse on NOIR
  tl.to('.hero__title-word--main', {
    textShadow: '0 0 120px rgba(180, 138, 74, 0.25)',
    duration: 2,
    ease: 'sine.inOut',
    repeat: -1,
    yoyo: true,
  }, 2.5);

  // Divider
  tl.to('.hero__divider', {
    opacity: 1, duration: 0.6, ease: 'power2.out'
  }, 2.2);
  tl.to('.hero__divider-line', {
    scaleX: 1, duration: 0.8, ease: 'power3.inOut'
  }, 2.3);
  tl.to('.hero__divider-diamond', {
    scale: 1, duration: 0.5, ease: 'back.out(1.7)'
  }, 2.6);

  // Subtitle
  tl.to('.hero__subtitle', {
    opacity: 0.7, duration: 0.8, ease: 'power2.out'
  }, 2.5);

  // Tagline
  tl.to('.hero__tagline', {
    opacity: 0.5, duration: 1, ease: 'power2.out'
  }, 2.8);

  // CTA
  tl.to('.hero__cta', {
    opacity: 1, duration: 0.8, ease: 'power2.out'
  }, 3);

  // Scroll indicator
  tl.to('.hero__scroll-indicator', {
    opacity: 0.5, duration: 0.6, ease: 'power2.out'
  }, 3.2);

  // Coordinates
  tl.to('.hero__coordinates', {
    opacity: 1, duration: 0.8, ease: 'power2.out'
  }, 3.4);

  return tl;
}

export function createHeroParallax(): void {
  const hero = document.querySelector('.hero');
  if (!hero) return;

  // Content parallax — fades and moves up on scroll
  gsap.to('.hero__content', {
    y: -120,
    opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: 1.5,
    },
  });

  // Smoke layer parallax — moves slower than content
  gsap.to('.hero__smoke-layer', {
    y: -60,
    ease: 'none',
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: 2,
    },
  });

  // Ember field parallax — moves up faster
  gsap.to('.hero__ember-field', {
    y: -150,
    ease: 'none',
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    },
  });

  // Light leaks fade on scroll
  gsap.to('.hero__light-leak', {
    opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: '60% top',
      scrub: 1,
    },
  });

  // Frame lines fade on scroll
  gsap.to('.hero__frame-line', {
    opacity: 0,
    ease: 'none',
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: '40% top',
      scrub: 1,
    },
  });

  // Scroll indicator fades immediately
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

  // Vignette intensifies on scroll
  gsap.to('.hero__vignette', {
    opacity: 1.5,
    ease: 'none',
    scrollTrigger: {
      trigger: hero,
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
    },
  });
}
